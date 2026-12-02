import { SPACING } from "@/constants/colors";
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

type FavoriteButtonProps = {
  isFavorite: boolean;
  onToggle: () => void;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const STAR_ACTIVE_COLOR = "#F4C430";

export const FavoriteButton = ({
  isFavorite,
  onToggle,
}: FavoriteButtonProps) => {
  const { colors } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scale.value = withSequence(
      withSpring(1.3, { damping: 10, stiffness: 300 }),
      withSpring(1, { damping: 12, stiffness: 200 }),
    );
    onToggle();
  }, [onToggle, scale]);

  return (
    <AnimatedPressable
      style={[styles.button, animatedStyle]}
      onPress={handlePress}
    >
      <Ionicons
        name={isFavorite ? "heart" : "heart-outline"}
        size={24}
        color={isFavorite ? STAR_ACTIVE_COLOR : colors.textSecondary}
      />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: SPACING.sm,
  },
});
