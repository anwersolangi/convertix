import { FONT, FONT_SIZE, RADIUS, SPACING } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { useCallback } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type NumPadProps = {
  onKeyPress: (key: string) => void;
  showNegative?: boolean;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type KeyVariant = "default" | "action" | "danger";

const NumKey = ({
  label,
  onPress,
  variant = "default",
  wide = false,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  variant?: KeyVariant;
  wide?: boolean;
  disabled?: boolean;
}) => {
  const { colors } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: disabled ? 0.35 : 1,
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.88, { damping: 15, stiffness: 500 });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 12, stiffness: 300 });
  }, [scale]);

  const handlePress = useCallback(() => {
    if (disabled) return;
    onPress();
  }, [onPress, disabled]);

  const bgColor =
    variant === "danger"
      ? `${colors.error}18`
      : variant === "action"
        ? colors.surfaceLight
        : colors.surface;

  const textColor =
    variant === "danger"
      ? colors.error
      : variant === "action"
        ? colors.textSecondary
        : colors.text;

  return (
    <AnimatedPressable
      style={[
        styles.key,
        wide && styles.keyWide,
        { backgroundColor: bgColor },
        animatedStyle,
      ]}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
    >
      {label === "⌫" ? (
        <Ionicons name="backspace-outline" size={24} color={textColor} />
      ) : (
        <Text
          style={[
            styles.keyText,
            { color: textColor },
            variant === "action" && styles.keyTextAction,
          ]}
        >
          {label}
        </Text>
      )}
    </AnimatedPressable>
  );
};

const KEYS_LAYOUT: { label: string; variant: KeyVariant }[][] = [
  [
    { label: "7", variant: "default" },
    { label: "8", variant: "default" },
    { label: "9", variant: "default" },
    { label: "C", variant: "danger" },
  ],
  [
    { label: "4", variant: "default" },
    { label: "5", variant: "default" },
    { label: "6", variant: "default" },
    { label: "⌫", variant: "action" },
  ],
  [
    { label: "1", variant: "default" },
    { label: "2", variant: "default" },
    { label: "3", variant: "default" },
    { label: "±", variant: "action" },
  ],
];

export const NumPad = ({ onKeyPress, showNegative = true }: NumPadProps) => {
  const renderRow = useCallback(
    (row: (typeof KEYS_LAYOUT)[0], rowIndex: number) => (
      <View key={rowIndex} style={styles.row}>
        {row.map((key, keyIndex) => (
          <NumKey
            key={keyIndex}
            label={key.label}
            onPress={() => onKeyPress(key.label)}
            variant={key.variant}
            disabled={key.label === "±" && !showNegative}
          />
        ))}
      </View>
    ),
    [onKeyPress, showNegative],
  );

  return (
    <View style={styles.container}>
      {KEYS_LAYOUT.map(renderRow)}
      <View style={styles.row}>
        <NumKey
          label="0"
          onPress={() => onKeyPress("0")}
          variant="default"
          wide
        />
        <NumKey label="." onPress={() => onKeyPress(".")} variant="action" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  row: {
    flexDirection: "row",
    gap: SPACING.sm,
  },
  key: {
    flex: 1,
    height: 60,
    borderRadius: RADIUS.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  keyWide: {
    flex: 2.08,
  },
  keyText: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT.semibold,
  },
  keyTextAction: {
    fontSize: FONT_SIZE.lg,
  },
});
