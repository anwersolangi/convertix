import { FONT, FONT_SIZE, RADIUS, SPACING } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

type ResultDisplayProps = {
  formula: string;
  lastUpdated?: string;
  isOffline?: boolean;
};

export const ResultDisplay = ({
  formula,
  lastUpdated,
  isOffline,
}: ResultDisplayProps) => {
  const { colors } = useTheme();

  const containerStyle = [
    styles.container,
    { backgroundColor: colors.glass, borderColor: colors.glassBorder },
  ];

  return (
    <Animated.View entering={FadeIn.duration(400)} style={containerStyle}>
      <Text style={[styles.formula, { color: colors.textSecondary }]}>
        {formula}
      </Text>
      {lastUpdated && (
        <Text style={[styles.updated, { color: colors.textTertiary }]}>
          Updated {lastUpdated}
        </Text>
      )}
      {isOffline && (
        <View
          style={[
            styles.offlineBadge,
            { backgroundColor: `${colors.warning}20` },
          ]}
        >
          <Text style={[styles.offlineText, { color: colors.warning }]}>
            Offline — using cached rates
          </Text>
        </View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: RADIUS.md,
    borderWidth: 1,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: "center",
    marginHorizontal: SPACING.lg,
  },
  formula: { fontSize: FONT_SIZE.sm, fontWeight: FONT.medium },
  updated: { fontSize: FONT_SIZE.xs, marginTop: 2 },
  offlineBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
    marginTop: SPACING.xs,
  },
  offlineText: { fontSize: FONT_SIZE.xs, fontWeight: FONT.medium },
});
