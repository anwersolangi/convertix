import { REVENUECAT_CONFIG } from "@/constants/config";
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Platform } from "react-native";
import Purchases, {
  CustomerInfo,
  LOG_LEVEL,
  PurchasesPackage,
  PACKAGE_TYPE,
} from "react-native-purchases";

type PurchaseContextType = {
  isSubscribed: boolean;
  isLoading: boolean;
  monthlyPackage: PurchasesPackage | null;
  yearlyPackage: PurchasesPackage | null;
  purchase: (pkg: PurchasesPackage) => Promise<boolean>;
  restorePurchases: () => Promise<boolean>;
};

const PurchaseContext = createContext<PurchaseContextType>({
  isSubscribed: false,
  isLoading: true,
  monthlyPackage: null,
  yearlyPackage: null,
  purchase: async () => false,
  restorePurchases: async () => false,
});

export const usePurchase = () => useContext(PurchaseContext);

const checkSubscription = (customerInfo: CustomerInfo): boolean => {
  return (
    typeof customerInfo.entitlements.active[REVENUECAT_CONFIG.entitlementId] !==
    "undefined"
  );
};

export const PurchaseProvider = ({ children }: { children: ReactNode }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [monthlyPackage, setMonthlyPackage] = useState<PurchasesPackage | null>(
    null,
  );
  const [yearlyPackage, setYearlyPackage] = useState<PurchasesPackage | null>(
    null,
  );

  useEffect(() => {
    const init = async () => {
      try {
        const apiKey =
          Platform.OS === "android"
            ? REVENUECAT_CONFIG.androidApiKey
            : REVENUECAT_CONFIG.iosApiKey;

        // Skip configuration if keys are still placeholders
        if (!apiKey || apiKey.includes("your-") || apiKey === "") {
          if (__DEV__) {
            console.warn("[RevenueCat] API Key is missing or not configured. Purchases will not work.");
          }
          setIsLoading(false);
          return;
        }

        Purchases.configure({ apiKey });

        // Enable debug logs in development for easier troubleshooting
        if (__DEV__) {
          Purchases.setLogLevel(LOG_LEVEL.DEBUG);
        }

        const [customerInfo, offerings] = await Promise.all([
          Purchases.getCustomerInfo(),
          Purchases.getOfferings(),
        ]);

        setIsSubscribed(checkSubscription(customerInfo));

        if (offerings.current) {
          const pkgs = offerings.current.availablePackages;
          const monthly =
            pkgs.find(
              (p) => p.product.identifier === REVENUECAT_CONFIG.monthlyProductId,
            ) ??
            pkgs.find((p) => p.packageType === PACKAGE_TYPE.MONTHLY) ??
            null;
          const yearly =
            pkgs.find(
              (p) => p.product.identifier === REVENUECAT_CONFIG.yearlyProductId,
            ) ??
            pkgs.find((p) => p.packageType === PACKAGE_TYPE.ANNUAL) ??
            null;
          setMonthlyPackage(monthly);
          setYearlyPackage(yearly);
        }
      } catch (error) {
        // Gracefully fail — app works without subscription
        if (__DEV__) console.warn("RevenueCat init error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    init();

    Purchases.addCustomerInfoUpdateListener((info) => {
      setIsSubscribed(checkSubscription(info));
    });
  }, []);

  const purchase = useCallback(
    async (pkg: PurchasesPackage): Promise<boolean> => {
      try {
        const { customerInfo } = await Purchases.purchasePackage(pkg);
        const subscribed = checkSubscription(customerInfo);
        setIsSubscribed(subscribed);
        return subscribed;
      } catch (error: any) {
        if (!error.userCancelled) {
          if (__DEV__) {
            console.warn("Purchase error details:", {
              code: error.code,
              message: error.message,
              underlyingError: error.underlyingErrorMessage,
              userCancelled: error.userCancelled,
            });
          }
        }
        return false;
      }
    },
    [],
  );

  const restorePurchases = useCallback(async (): Promise<boolean> => {
    try {
      const customerInfo = await Purchases.restorePurchases();
      const subscribed = checkSubscription(customerInfo);
      setIsSubscribed(subscribed);
      return subscribed;
    } catch (error: any) {
      if (__DEV__) {
        console.warn("Restore error details:", {
          code: error.code,
          message: error.message,
          underlyingError: error.underlyingErrorMessage,
        });
      }
      return false;
    }
  }, []);

  return (
    <PurchaseContext.Provider
      value={{
        isSubscribed,
        isLoading,
        monthlyPackage,
        yearlyPackage,
        purchase,
        restorePurchases,
      }}
    >
      {children}
    </PurchaseContext.Provider>
  );
};
