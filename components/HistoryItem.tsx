import {
  CATEGORY_COLORS,
  FONT,
  FONT_SIZE,
  RADIUS,
  SPACING,
} from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { timeAgo } from "@/utils/format";
import { HistoryEntry } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import { useCallback } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type HistoryItemProps = {
  item: HistoryEntry;
  onPress: (item: HistoryEntry) => void;
  onDelete: (id: string) => void;
};

export const HistoryItem = ({ item, onPress, onDelete }: HistoryItemProps) => {
  const { colors } = useTheme();
  const translateX = useSharedValue(0);
  const categoryColor = CATEGORY_COLORS[item.categoryId] ?? colors.accent;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const deleteItem = useCallback(() => {
    onDelete(item.id);
  }, [item.id, onDelete]);

  const pan = Gesture.Pan()
    .activeOffsetX([-15, 15])
    .onUpdate((e) => {
      if (e.translationX < 0) {
        translateX.value = Math.max(e.translationX, -80);
      }
    })
    .onEnd((e) => {
      if (e.translationX < -60) {
        translateX.value = withTiming(-80);
      } else {
        translateX.value = withTiming(0);
      }
    });

  const handleDeletePress = useCallback(() => {
    translateX.value = withTiming(-300, { duration: 200 }, () => {
      runOnJS(deleteItem)();
    });
  }, [translateX, deleteItem]);

  const handleItemPress = useCallback(() => {
    onPress(item);
  }, [onPress, item]);

  const containerStyle = [
    styles.container,
    { backgroundColor: colors.glass, borderColor: colors.glassBorder },
    animatedStyle,
  ];

  return (
    <View style={styles.wrapper}>
      <Pressable style={styles.deleteButton} onPress={handleDeletePress}>
        <Ionicons name="trash-outline" size={20} color={colors.white} />
      </Pressable>
      <GestureDetector gesture={pan}>
        <Animated.View style={containerStyle}>
          <Pressable style={styles.content} onPress={handleItemPress}>
            <View
              style={[styles.colorDot, { backgroundColor: categoryColor }]}
            />
            <View style={styles.textContainer}>
              <Text
                style={[styles.conversion, { color: colors.text }]}
                numberOfLines={1}
              >
                {item.fromLabel}
                <Text style={[styles.arrow, { color: colors.accent }]}>
                  {" "}
                  →{" "}
                </Text>
                {item.toLabel}
              </Text>
              <Text style={[styles.timestamp, { color: colors.textTertiary }]}>
                {timeAgo(new Date(item.timestamp))}
              </Text>
            </View>
          </Pressable>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: SPACING.sm, marginHorizontal: SPACING.lg },
  deleteButton: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: 72,
    backgroundColor: "#E74C3C",
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  container: { borderRadius: RADIUS.md, borderWidth: 1 },
  content: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    gap: SPACING.md,
  },
  colorDot: { width: 8, height: 8, borderRadius: 4 },
  textContainer: { flex: 1 },
  conversion: { fontSize: FONT_SIZE.md, fontWeight: FONT.medium },
  arrow: {},
  timestamp: { fontSize: FONT_SIZE.xs, marginTop: 2 },
});
