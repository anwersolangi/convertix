import { FONT, FONT_SIZE, RADIUS, SHADOW, SPACING } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { Unit } from "@/data/units";
import { formatInputDisplay } from "@/utils/format";
import { Ionicons } from "@expo/vector-icons";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type UnitInputProps = {
  unit: Unit;
  value: string;
  isResult?: boolean;
  isFocused?: boolean;
  onUnitPress: () => void;
  categoryColor: string;
};

const AnimatedView = Animated.createAnimatedComponent(View);

export const UnitInput = ({
  unit,
  value,
  isResult = false,
  isFocused = false,
  onUnitPress,
  categoryColor,
}: UnitInputProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const scale = useSharedValue(1);
  const unitScale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  useEffect(() => {
    scale.value = withSpring(isFocused ? 1.02 : 1, {
      damping: 20,
      stiffness: 200,
    });
  }, [isFocused, scale]);

  const unitAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: unitScale.value }],
  }));

  const handleUnitPressIn = useCallback(() => {
    unitScale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
  }, [unitScale]);

  const handleUnitPressOut = useCallback(() => {
    unitScale.value = withSpring(1, { damping: 15, stiffness: 300 });
  }, [unitScale]);

  const displayValue = isResult ? value : formatInputDisplay(value);

  const containerStyle = [
    styles.container,
    {
      backgroundColor: colors.glass,
      borderColor: isFocused ? colors.borderFocus : colors.glassBorder,
    },
    animatedStyle,
  ];
  const unitBtnStyle = [
    styles.unitButton,
    { backgroundColor: `${categoryColor}15` },
  ];
  const symbolStyle = [styles.unitSymbol, { color: categoryColor }];
  const nameStyle = [styles.unitName, { color: colors.textSecondary }];
  const valueStyle = [
    styles.value,
    { color: isResult ? colors.accent : colors.text },
    isResult && styles.resultValue,
    displayValue.length > 12 && styles.valueSmall,
  ];
  const badgeBgStyle = [
    styles.resultBadge,
    { backgroundColor: `${colors.accent}20` },
  ];
  const badgeTextStyle = [styles.resultBadgeText, { color: colors.accent }];

  return (
    <AnimatedView style={containerStyle}>
      <View style={styles.topRow}>
        <Animated.View style={unitAnimatedStyle}>
          <Pressable
            style={unitBtnStyle}
            onPress={onUnitPress}
            onPressIn={handleUnitPressIn}
            onPressOut={handleUnitPressOut}
          >
            <Text style={symbolStyle}>{unit.symbol}</Text>
            <Text style={nameStyle} numberOfLines={1}>
              {t(`units.${unit.id}`, unit.name)}
            </Text>
            <Ionicons name="chevron-down" size={12} color={colors.textSecondary} />
          </Pressable>
        </Animated.View>
      </View>
      <Text style={valueStyle} numberOfLines={1} adjustsFontSizeToFit>
        {displayValue}
      </Text>
      {isResult && (
        <View style={badgeBgStyle}>
          <Text style={badgeTextStyle}>{t("common.result", "Result")}</Text>
        </View>
      )}
    </AnimatedView>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.md,
    ...SHADOW.card,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  unitButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    gap: SPACING.xs,
  },
  unitSymbol: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.bold,
  },
  unitName: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT.medium,
    maxWidth: 150,
  },
  value: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT.bold,
    letterSpacing: -0.5,
  },
  resultValue: {
    fontSize: FONT_SIZE.result,
  },
  valueSmall: {
    fontSize: FONT_SIZE.xl,
  },
  resultBadge: {
    position: "absolute",
    top: SPACING.md,
    right: SPACING.md,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  resultBadgeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT.medium,
  },
});
