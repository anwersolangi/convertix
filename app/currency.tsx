import { CurrencyPicker } from "@/components/CurrencyPicker";
import { FavoriteButton } from "@/components/FavoriteButton";
import { NumPad } from "@/components/NumPad";
import { ResultDisplay } from "@/components/ResultDisplay";
import { SwapButton } from "@/components/SwapButton";
import { UnitInput } from "@/components/UnitInput";
import {
  CATEGORY_COLORS,
  FONT_SIZE,
  RADIUS,
  SPACING,
} from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { currencies, Currency, getCurrencyByCode } from "@/data/currencies";
import { useCurrency } from "@/hooks/useCurrency";
import { useInterstitialAd } from "@/hooks/useInterstitialAd";
import { formatResult, parseInputValue, timeAgo } from "@/utils/format";
import {
  addFavorite,
  addHistory,
  isFavorite as checkFavorite,
  generateId,
  removeFavorite,
} from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { APP_CONFIG } from "@/constants/config";
import { usePurchase } from "@/context/PurchaseContext";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const makeCurrencyUnit = (currency: Currency) => ({
  id: currency.code,
  name: `${currency.flag} ${currency.code}`,
  symbol: currency.code,
  toBase: 1,
});

const CurrencyScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ fromId?: string; toId?: string }>();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const color = CATEGORY_COLORS.currency;

  const [fromCode, setFromCode] = useState(params.fromId ?? "USD");
  const [toCode, setToCode] = useState(params.toId ?? "PKR");
  const [input, setInput] = useState("1");
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [isFav, setIsFav] = useState(false);

  const {
    rates,
    lastUpdated,
    isLoading,
    isOffline,
    convert: convertCurrency,
    getFormula,
    shouldShowInterstitial,
    trackConversion,
  } = useCurrency();
  const { show: showInterstitial } = useInterstitialAd();
  const { isSubscribed } = usePurchase();
  const hasUserTyped = useRef(false);

  useEffect(() => {
    setIsFav(checkFavorite("currency", fromCode, toCode));
  }, [fromCode, toCode]);

  const result = useMemo(() => {
    const val = parseInputValue(input);
    return convertCurrency(val, fromCode, toCode);
  }, [input, fromCode, toCode, convertCurrency]);

  const formattedResult = useMemo(() => formatResult(result), [result]);

  const formula = useMemo(
    () =>
      Object.keys(rates).length > 0
        ? getFormula(fromCode, toCode)
        : t("common.loadingRates", "Loading rates..."),
    [fromCode, toCode, rates, getFormula, t],
  );

  const lastUpdatedText = useMemo(
    () => (lastUpdated ? timeAgo(lastUpdated) : undefined),
    [lastUpdated],
  );

  const handleInput = useCallback((key: string) => {
    hasUserTyped.current = true;
    setInput((prev) => {
      if (key === "C") return "0";
      if (key === "⌫") {
        const next = prev.slice(0, -1);
        return next === "" ? "0" : next;
      }
      if (key === "±") return prev;
      if (key === ".") {
        if (prev.includes(".")) return prev;
        return `${prev}.`;
      }
      if (prev === "0" && key !== ".") return key;
      if (prev.length >= 15) return prev;
      return `${prev}${key}`;
    });
  }, []);

  const handleSwap = useCallback(() => {
    setFromCode(toCode);
    setToCode(fromCode);
    const newVal = formatResult(result).replace(/,/g, "");
    setInput(newVal);
  }, [fromCode, toCode, result]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (
        hasUserTyped.current &&
        input !== "0" &&
        input !== "" &&
        Object.keys(rates).length > 0
      ) {
        trackConversion();
        addHistory({
          id: generateId(),
          categoryId: "currency",
          fromUnitId: fromCode,
          toUnitId: toCode,
          fromValue: input,
          toValue: formattedResult,
          fromLabel: `${input} ${fromCode}`,
          toLabel: `${formattedResult} ${toCode}`,
          timestamp: Date.now(),
        });
        if (APP_CONFIG.enableAds && !isSubscribed && shouldShowInterstitial()) {
          showInterstitial();
        }
      }
    }, 1500);
    return () => clearTimeout(timeout);
  }, [
    input,
    fromCode,
    toCode,
    formattedResult,
    rates,
    isSubscribed,
    trackConversion,
    shouldShowInterstitial,
    showInterstitial,
  ]);

  const toggleFavorite = useCallback(() => {
    const id = `currency_${fromCode}_${toCode}`;
    if (isFav) {
      removeFavorite(id);
      setIsFav(false);
    } else {
      addFavorite({
        id,
        categoryId: "currency",
        fromUnitId: fromCode,
        toUnitId: toCode,
        fromLabel: fromCode,
        toLabel: toCode,
      });
      setIsFav(true);
    }
  }, [fromCode, toCode, isFav]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleOpenFromPicker = useCallback(() => {
    setShowFromPicker(true);
  }, []);

  const handleCloseFromPicker = useCallback(() => {
    setShowFromPicker(false);
  }, []);

  const handleOpenToPicker = useCallback(() => {
    setShowToPicker(true);
  }, []);

  const handleCloseToPicker = useCallback(() => {
    setShowToPicker(false);
  }, []);

  const handleFromSelect = useCallback((c: Currency) => {
    setFromCode(c.code);
  }, []);

  const handleToSelect = useCallback((c: Currency) => {
    setToCode(c.code);
  }, []);

  const fromCurrency = getCurrencyByCode(fromCode);
  const toCurrency = getCurrencyByCode(toCode);
  const fromUnit = fromCurrency
    ? makeCurrencyUnit(fromCurrency)
    : makeCurrencyUnit(currencies[0]);
  const toUnit = toCurrency
    ? makeCurrencyUnit(toCurrency)
    : makeCurrencyUnit(currencies[1]);

  const containerStyle = useMemo(
    () => [
      styles.container,
      { 
        paddingTop: insets.top, 
        paddingBottom: insets.bottom + SPACING.sm,
        backgroundColor: colors.background 
      },
    ],
    [insets.top, insets.bottom, colors.background],
  );



  return (
    <GestureHandlerRootView>
      <View style={containerStyle}>
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
          <View style={styles.headerTitle}>
            <Text style={[styles.headerName, { color }]}>
              {t("categories.currency")}
            </Text>
            {isLoading && (
              <Text
                style={[styles.loadingText, { color: colors.textTertiary }]}
              >
                {t("common.updatingRates", "Updating rates...")}
              </Text>
            )}
          </View>
          <FavoriteButton isFavorite={isFav} onToggle={toggleFavorite} />
        </View>

        <View style={styles.content}>
          <Animated.View
            entering={FadeInDown.delay(100).springify()}
            style={styles.inputSection}
          >
            <UnitInput
              unit={fromUnit}
              value={input}
              isFocused={true}
              onUnitPress={handleOpenFromPicker}
              categoryColor={color}
            />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(150).springify()}>
            <SwapButton onSwap={handleSwap} color={color} />
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(200).springify()}
            style={styles.inputSection}
          >
            <UnitInput
              unit={toUnit}
              value={formattedResult}
              isResult={true}
              onUnitPress={handleOpenToPicker}
              categoryColor={color}
            />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(250).springify()}>
            <ResultDisplay
              formula={formula}
              lastUpdated={lastUpdatedText}
              isOffline={isOffline}
            />
          </Animated.View>
        </View>

        <Animated.View entering={FadeInDown.delay(300).springify()}>
          <NumPad onKeyPress={handleInput} showNegative={false} />
        </Animated.View>



        <CurrencyPicker
          visible={showFromPicker}
          currencies={currencies}
          selectedCode={fromCode}
          onSelect={handleFromSelect}
          onClose={handleCloseFromPicker}
        />

        <CurrencyPicker
          visible={showToPicker}
          currencies={currencies}
          selectedCode={toCode}
          onSelect={handleToSelect}
          onClose={handleCloseToPicker}
        />
      </View>
    </GestureHandlerRootView>
  );
};

export default CurrencyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    flex: 1,
    alignItems: "center",
  },
  headerName: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "700",
  },
  loadingText: {
    fontSize: FONT_SIZE.xs,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    justifyContent: "center",
  },
  inputSection: {
    marginVertical: SPACING.xs,
  },
});
