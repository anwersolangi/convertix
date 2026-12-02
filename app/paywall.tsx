import { REVENUECAT_CONFIG } from "@/constants/config";
import {
  FONT,
  FONT_SIZE,
  RADIUS,
  SHADOW,
  SPACING,
} from "@/constants/colors";
import { usePurchase } from "@/context/PurchaseContext";
import { useTheme } from "@/context/ThemeContext";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const GOLD = "#D97706"; // Refined Amber/Gold
const GOLD_LIGHT = "rgba(217, 119, 6, 0.1)";

const PRIVACY_POLICY_URL = "https://yoursite.com/privacy";
const TERMS_URL = "https://yoursite.com/terms";

type Plan = "monthly" | "yearly";

const FeatureRow = ({
  icon,
  label,
  delay,
}: {
  icon: string;
  label: string;
  delay: number;
}) => {
  const { colors } = useTheme();
  return (
    <Animated.View
      entering={FadeInDown.delay(delay).springify()}
      style={styles.featureRow}
    >
      <View style={[styles.featureIconContainer, { backgroundColor: colors.surfaceLight }]}>
        <Ionicons name={icon as any} size={20} color={colors.accent} />
      </View>
      <Text style={[styles.featureLabel, { color: colors.textSecondary }]}>{label}</Text>
    </Animated.View>
  );
};

const PaywallScreen = () => {
  const { colors, isDark } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isSubscribed, isLoading, monthlyPackage, yearlyPackage, purchase, restorePurchases } =
    usePurchase();

  const [selectedPlan, setSelectedPlan] = useState<Plan>("yearly");
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);

  const monthlyPrice =
    monthlyPackage?.product?.priceString ??
    REVENUECAT_CONFIG.monthlyFallbackPrice;
  const yearlyPrice =
    yearlyPackage?.product?.priceString ??
    REVENUECAT_CONFIG.yearlyFallbackPrice;

  const handleClose = useCallback(() => {
    router.back();
  }, [router]);

  const handlePurchase = useCallback(async () => {
    const pkg = selectedPlan === "monthly" ? monthlyPackage : yearlyPackage;
    if (!pkg) {
      Alert.alert(
        t("paywall.purchaseError", "Purchase failed. Please try again."),
      );
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsPurchasing(true);
    const success = await purchase(pkg);
    setIsPurchasing(false);

    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    }
  }, [selectedPlan, monthlyPackage, yearlyPackage, purchase, router, t]);

  const handleRestore = useCallback(async () => {
    setIsRestoring(true);
    const success = await restorePurchases();
    setIsRestoring(false);

    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        t("paywall.alreadySubscribed", "You're Ad-Free!"),
        t("paywall.subscribedSubtitle", "Thank you for supporting ConvertiX"),
        [{ text: "OK", onPress: () => router.back() }],
      );
    } else {
      Alert.alert(
        t("paywall.restoreNotFound", "No active subscription found"),
        t(
          "paywall.restoreNotFoundMessage",
          "We couldn't find an active subscription to restore.",
        ),
      );
    }
  }, [restorePurchases, router, t]);

  const cardSelectedStyle = {
    borderColor: colors.accent,
    backgroundColor: isDark ? "rgba(99,102,241,0.08)" : "rgba(67,56,202,0.04)",
  };

  const cardBaseStyle = {
    borderColor: colors.border,
    backgroundColor: colors.surface,
  };

  if (isSubscribed) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.subscribedContent}>
          <Animated.View entering={FadeInDown.springify()} style={styles.successIcon}>
            <Ionicons name="shield-checkmark" size={80} color={colors.success} />
          </Animated.View>
          <Text style={[styles.subscribedTitle, { color: colors.text }]}>
            {t("paywall.alreadySubscribed", "You're Ad-Free!")}
          </Text>
          <Text style={[styles.subscribedSubtitle, { color: colors.textSecondary }]}>
            {t("paywall.subscribedSubtitle", "Thank you for supporting ConvertiX")}
          </Text>
          <Pressable
            style={[styles.ctaButton, { backgroundColor: colors.accent }, styles.shadowMedium]}
            onPress={handleClose}
          >
            <Text style={styles.ctaText}>{t("paywall.continueCTA", "Continue")}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Pressable 
        style={[styles.closeButton, { top: insets.top + 10, backgroundColor: colors.surfaceLight }]} 
        onPress={handleClose}
      >
        <Ionicons name="close" size={20} color={colors.text} />
      </Pressable>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 40 }]}
      >
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
          <View style={[styles.proBadge, { backgroundColor: GOLD_LIGHT }]}>
            <Text style={[styles.proBadgeText, { color: GOLD }]}>PREMIUM</Text>
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            {t("paywall.title", "Go Ad-Free")}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {t("paywall.subtitle", "Enjoy ConvertiX without interruptions")}
          </Text>
        </Animated.View>

        <View style={styles.features}>
          <FeatureRow
            icon="ban"
            label={t("paywall.feature1", "No banner or interstitial ads")}
            delay={200}
          />
          <FeatureRow
            icon="rocket"
            label={t("paywall.feature2", "Smooth, uninterrupted conversions")}
            delay={300}
          />
          <FeatureRow
            icon="heart"
            label={t("paywall.feature3", "Support independent development")}
            delay={400}
          />
        </View>

        <View style={styles.plansContainer}>
          {isLoading ? (
            <ActivityIndicator color={colors.accent} size="large" style={{ marginVertical: 40 }} />
          ) : (
            <>
              <Pressable
                style={[
                  styles.planCard,
                  selectedPlan === "monthly" ? cardSelectedStyle : cardBaseStyle,
                  selectedPlan === "monthly" && styles.shadowLight
                ]}
                onPress={() => {
                  setSelectedPlan("monthly");
                }}
              >
                <View style={styles.planHeader}>
                  <Text style={[styles.planLabel, { color: colors.textSecondary }]}>
                    {t("paywall.monthlyLabel", "Monthly")}
                  </Text>
                  {selectedPlan === "monthly" && (
                    <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
                  )}
                </View>
                <View style={styles.priceRow}>
                  <Text style={[styles.planPrice, { color: colors.text }]}>{monthlyPrice}</Text>
                  <Text style={[styles.planPeriod, { color: colors.textTertiary }]}>
                    {t("paywall.monthlyPer", "/ month")}
                  </Text>
                </View>
              </Pressable>

              <Pressable
                style={[
                  styles.planCard,
                  styles.yearlyCard,
                  selectedPlan === "yearly" ? cardSelectedStyle : cardBaseStyle,
                  selectedPlan === "yearly" && styles.shadowMedium
                ]}
                onPress={() => {
                  setSelectedPlan("yearly");
                }}
              >
                <View style={[styles.bestValueTag, { backgroundColor: colors.accent }]}>
                  <Text style={styles.bestValueText}>{t("paywall.bestValue", "BEST VALUE")}</Text>
                </View>
                <View style={styles.planHeader}>
                  <Text style={[styles.planLabel, { color: colors.textSecondary }]}>
                    {t("paywall.yearlyLabel", "Yearly")}
                  </Text>
                  {selectedPlan === "yearly" && (
                    <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
                  )}
                </View>
                <View style={styles.priceRow}>
                  <Text style={[styles.planPrice, { color: colors.text }]}>{yearlyPrice}</Text>
                  <Text style={[styles.planPeriod, { color: colors.textTertiary }]}>
                    {t("paywall.yearlyPer", "/ year")}
                  </Text>
                </View>
                <View style={[styles.savingsBadge, { backgroundColor: isDark ? "rgba(78,159,110,0.2)" : "rgba(46,139,87,0.1)" }]}>
                  <Text style={[styles.savingsText, { color: colors.success }]}>
                    {t("paywall.yearlyDiscount", "Save 33%")}
                  </Text>
                </View>
              </Pressable>
            </>
          )}
        </View>

        <Animated.View entering={FadeInDown.delay(500).springify()} style={styles.actions}>
          <Pressable
            style={[
              styles.ctaButton,
              { backgroundColor: colors.accent, opacity: isPurchasing ? 0.8 : 1 },
              styles.shadowMedium,
            ]}
            onPress={handlePurchase}
            disabled={isPurchasing || isLoading}
          >
            {isPurchasing ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.ctaText}>
                {selectedPlan === "monthly"
                  ? `${t("paywall.ctaStart", "Start")} · ${monthlyPrice}/${t("paywall.mo", "mo")}`
                  : `${t("paywall.ctaGet", "Get Yearly")} · ${yearlyPrice}/${t("paywall.yr", "yr")}`}
              </Text>
            )}
          </Pressable>

          <Pressable 
            style={styles.restoreButton} 
            onPress={handleRestore} 
            disabled={isRestoring}
          >
            {isRestoring ? (
              <ActivityIndicator size="small" color={colors.textTertiary} />
            ) : (
              <Text style={[styles.restoreText, { color: colors.textTertiary }]}>
                {t("paywall.restore", "Restore Purchases")}
              </Text>
            )}
          </Pressable>

          <View style={styles.legalLinks}>
            <Pressable onPress={() => Linking.openURL(TERMS_URL)}>
              <Text style={[styles.legalText, { color: colors.textTertiary }]}>
                {t("paywall.terms", "Terms")}
              </Text>
            </Pressable>
            <View style={[styles.legalDot, { backgroundColor: colors.textTertiary }]} />
            <Pressable onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}>
              <Text style={[styles.legalText, { color: colors.textTertiary }]}>
                {t("paywall.privacy", "Privacy")}
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

export default PaywallScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: SPACING.lg,
  },
  closeButton: {
    position: "absolute",
    right: SPACING.md,
    zIndex: 10,
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  proBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    marginBottom: SPACING.sm,
  },
  proBadgeText: {
    fontSize: 12,
    fontWeight: FONT.bold,
    letterSpacing: 1,
  },
  title: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT.bold,
    textAlign: "center",
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZE.md,
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: SPACING.lg,
  },
  features: {
    width: "100%",
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  featureIconContainer: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  featureLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.medium,
    flex: 1,
  },
  plansContainer: {
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  planCard: {
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    padding: SPACING.lg,
    gap: SPACING.xs,
  },
  yearlyCard: {
    paddingTop: SPACING.xl,
  },
  planHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  planLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.semibold,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  planPrice: {
    fontSize: 28,
    fontWeight: FONT.bold,
  },
  planPeriod: {
    fontSize: FONT_SIZE.sm,
  },
  savingsBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
    marginTop: 4,
  },
  savingsText: {
    fontSize: 12,
    fontWeight: FONT.bold,
  },
  bestValueTag: {
    position: "absolute",
    top: -12,
    right: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    zIndex: 1,
  },
  bestValueText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: FONT.bold,
    letterSpacing: 0.5,
  },
  actions: {
    alignItems: "center",
    gap: SPACING.lg,
  },
  ctaButton: {
    width: "100%",
    height: 60,
    borderRadius: RADIUS.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT.bold,
  },
  restoreButton: {
    paddingVertical: 4,
  },
  restoreText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT.medium,
  },
  legalLinks: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    opacity: 0.6,
  },
  legalText: {
    fontSize: 12,
  },
  legalDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
  },
  shadowLight: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  shadowMedium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  subscribedContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.xl,
    gap: SPACING.lg,
  },
  successIcon: {
    marginBottom: SPACING.md,
  },
  subscribedTitle: {
    fontSize: 24,
    fontWeight: FONT.bold,
    textAlign: "center",
  },
  subscribedSubtitle: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },
});
