import {
  FONT,
  FONT_SIZE,
  RADIUS,
  SPACING,
  ThemeMode,
} from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type OptionProps = {
  mode: ThemeMode;
  label: string;
  isActive: boolean;
  onPress: () => void;
  icon: React.ReactNode;
  accentColor: string;
  surfaceColor: string;
  textColor: string;
  textSecondaryColor: string;
  borderColor: string;
};

const ThemeOption = ({
  label,
  isActive,
  onPress,
  icon,
  accentColor,
  surfaceColor,
  textColor,
  textSecondaryColor,
  borderColor,
}: OptionProps) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.94, { damping: 15, stiffness: 300 });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  }, [scale]);

  const handlePress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  }, [onPress]);

  const activeBg = isActive ? `${accentColor}18` : surfaceColor;
  const activeBorder = isActive ? accentColor : borderColor;

  return (
    <AnimatedPressable
      style={[
        styles.option,
        { backgroundColor: activeBg, borderColor: activeBorder },
        animatedStyle,
      ]}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      {icon}
      <Text
        style={[
          styles.optionLabel,
          { color: isActive ? accentColor : textSecondaryColor },
        ]}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
};

export const ThemeToggle = () => {
  const { colors, mode, setMode } = useTheme();
  const { t } = useTranslation();

  const handleDark = useCallback(() => setMode("dark"), [setMode]);
  const handleLight = useCallback(() => setMode("light"), [setMode]);
  const handleSystem = useCallback(() => setMode("system"), [setMode]);

  const moonIcon = (
    <Ionicons
      name="moon-outline"
      size={20}
      color={mode === "dark" ? colors.accent : colors.textSecondary}
    />
  );

  const sunIcon = (
    <Ionicons
      name="sunny-outline"
      size={20}
      color={mode === "light" ? colors.accent : colors.textSecondary}
    />
  );

  const systemIcon = (
    <Ionicons
      name="phone-portrait-outline"
      size={20}
      color={mode === "system" ? colors.accent : colors.textSecondary}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        {t("settings.appearance", "Appearance")}
      </Text>
      <View style={styles.row}>
        <ThemeOption
          mode="dark"
          label={t("settings.themeDark", "Dark")}
          isActive={mode === "dark"}
          onPress={handleDark}
          icon={moonIcon}
          accentColor={colors.accent}
          surfaceColor={colors.surface}
          textColor={colors.text}
          textSecondaryColor={colors.textSecondary}
          borderColor={colors.border}
        />
        <ThemeOption
          mode="light"
          label={t("settings.themeLight", "Light")}
          isActive={mode === "light"}
          onPress={handleLight}
          icon={sunIcon}
          accentColor={colors.accent}
          surfaceColor={colors.surface}
          textColor={colors.text}
          textSecondaryColor={colors.textSecondary}
          borderColor={colors.border}
        />
        <ThemeOption
          mode="system"
          label={t("settings.themeSystem", "System")}
          isActive={mode === "system"}
          onPress={handleSystem}
          icon={systemIcon}
          accentColor={colors.accent}
          surfaceColor={colors.surface}
          textColor={colors.text}
          textSecondaryColor={colors.textSecondary}
          borderColor={colors.border}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT.semibold,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  row: {
    flexDirection: "row",
    gap: SPACING.sm,
  },
  option: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    gap: SPACING.xs,
  },
  optionLabel: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT.medium,
  },
});
