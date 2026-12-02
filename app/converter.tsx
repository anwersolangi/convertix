import { FavoriteButton } from "@/components/FavoriteButton";
import { NumPad } from "@/components/NumPad";
import { ResultDisplay } from "@/components/ResultDisplay";
import { SwapButton } from "@/components/SwapButton";
import { UnitInput } from "@/components/UnitInput";
import { UnitPicker } from "@/components/UnitPicker";
import {
  CATEGORY_COLORS,
  FONT_SIZE,
  RADIUS,
  SPACING,
} from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { categories, getCategoryById } from "@/data/units";
import { useConverter } from "@/hooks/useConverter";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const FALLBACK_CATEGORY = categories[1];

const ConverterScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{
    categoryId: string;
    fromId?: string;
    toId?: string;
  }>();
  const { colors } = useTheme();
  const { t } = useTranslation();

  const category = getCategoryById(params.categoryId);
  const safeCategory = useMemo(
    () =>
      category && category.units.length >= 2 ? category : FALLBACK_CATEGORY,
    [category],
  );

  const color = CATEGORY_COLORS[safeCategory.id] ?? colors.accent;

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const hasUserTyped = useRef(false);

  const {
    fromUnit,
    toUnit,
    setFromUnit,
    setToUnit,
    input,
    formattedResult,
    formula,
    handleInput,
    swap,
    saveToHistory,
    isFav,
    toggleFavorite,
  } = useConverter({
    category: safeCategory,
    initialFromId: params.fromId,
    initialToId: params.toId,
  });

  // Wrap handleInput to track that the user has explicitly typed
  const handleInputWithTracking = useCallback(
    (key: string) => {
      hasUserTyped.current = true;
      handleInput(key);
    },
    [handleInput],
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (hasUserTyped.current && input !== "0" && input !== "") {
        saveToHistory();
      }
    }, 1000);
    return () => clearTimeout(timeout);
  }, [input, fromUnit.id, toUnit.id, saveToHistory]);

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

  const headerNameStyle = useMemo(
    () => [styles.headerName, { color }],
    [color],
  );



  const categoryName = t(`categories.${safeCategory.id}`, safeCategory.name);
  const isTemperature = safeCategory.id === "temperature";
  const fromTitle = t("common.from", { category: categoryName, defaultValue: `From (${categoryName})` });
  const toTitle = t("common.to", { category: categoryName, defaultValue: `To (${categoryName})` });

  if (!category || category.units.length < 2) {
    return (
      <View style={containerStyle}>
        <Text style={[styles.errorText, { color: colors.textSecondary }]}>
          {t("converter.categoryNotFound", "Category not found")}
        </Text>
      </View>
    );
  }

  return (
    <View style={containerStyle}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerTitle}>
          <Text style={headerNameStyle}>{categoryName}</Text>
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
          <SwapButton onSwap={swap} color={color} />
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
          <ResultDisplay formula={formula} />
        </Animated.View>
      </View>

      <Animated.View entering={FadeInDown.delay(300).springify()}>
        <NumPad onKeyPress={handleInputWithTracking} showNegative={isTemperature} />
      </Animated.View>



      <UnitPicker
        visible={showFromPicker}
        units={safeCategory.units}
        selectedUnit={fromUnit}
        categoryColor={color}
        onSelect={setFromUnit}
        onClose={handleCloseFromPicker}
        title={fromTitle}
      />

      <UnitPicker
        visible={showToPicker}
        units={safeCategory.units}
        selectedUnit={toUnit}
        categoryColor={color}
        onSelect={setToUnit}
        onClose={handleCloseToPicker}
        title={toTitle}
      />
    </View>
  );
};

export default ConverterScreen;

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
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    justifyContent: "center",
  },
  inputSection: {
    marginVertical: SPACING.xs,
  },
  errorText: {
    fontSize: FONT_SIZE.lg,
    textAlign: "center",
    marginTop: 100,
  },
});
