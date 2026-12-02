import { RADIUS, SHADOW, SPACING } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useCallback } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

type SwapButtonProps = {
  onSwap: () => void;
  color?: string;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const SwapButton = ({ onSwap, color }: SwapButtonProps) => {
  const { colors } = useTheme();
  const buttonColor = color ?? colors.accent;
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }, { scale: scale.value }],
  }));

  const handlePress = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    rotation.value = withSpring(rotation.value + 180, {
      damping: 12,
      stiffness: 100,
    });
    scale.value = withSequence(
      withSpring(1.15, { damping: 10, stiffness: 300 }),
      withSpring(1, { damping: 15, stiffness: 200 }),
    );
    onSwap();
  }, [onSwap, rotation, scale]);

  const buttonStyle = [
    styles.button,
    { backgroundColor: buttonColor },
    animatedStyle,
  ];

  return (
    <AnimatedPressable style={buttonStyle} onPress={handlePress}>
      <Ionicons name="swap-vertical" size={24} color={colors.white} />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginVertical: -SPACING.md,
    zIndex: 10,
    ...SHADOW.button,
  },
});
