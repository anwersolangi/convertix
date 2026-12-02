import { AdBanner } from "@/components/AdBanner";
import { HistoryItem } from "@/components/HistoryItem";
import { FONT, FONT_SIZE, RADIUS, SPACING } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useHistory } from "@/hooks/useHistory";
import { HistoryEntry } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, SectionList, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HistoryScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { grouped, refresh, remove, clearHistory } = useHistory();

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleItemPress = useCallback(
    (item: HistoryEntry) => {
      if (item.categoryId === "currency") {
        router.push({
          pathname: "/currency",
          params: { fromId: item.fromUnitId, toId: item.toUnitId },
        });
      } else {
        router.push({
          pathname: "/converter",
          params: {
            categoryId: item.categoryId,
            fromId: item.fromUnitId,
            toId: item.toUnitId,
          },
        });
      }
    },
    [router],
  );

  const containerStyle = useMemo(
    () => [
      styles.container,
      { paddingTop: insets.top, backgroundColor: colors.background },
    ],
    [insets.top, colors.background],
  );



  const headerTitleStyle = useMemo(
    () => [styles.headerTitle, { color: colors.text }],
    [colors.text],
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: { title: string } }) => (
      <Animated.View entering={FadeInDown.springify()}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          {section.title}
        </Text>
      </Animated.View>
    ),
    [colors.textSecondary],
  );

  const handleDeleteItem = useCallback(
    (id: string) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      remove(id);
    },
    [remove],
  );

  const renderItem = useCallback(
    ({ item }: { item: HistoryEntry }) => (
      <HistoryItem
        item={item}
        onPress={handleItemPress}
        onDelete={handleDeleteItem}
      />
    ),
    [handleItemPress, handleDeleteItem],
  );

  const keyExtractor = useCallback((item: HistoryEntry) => item.id, []);

  const hasHistory = grouped.length > 0;

  const handleClearHistory = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    clearHistory();
  }, [clearHistory]);

  const renderRightHeader = useMemo(() => {
    if (hasHistory) {
      return (
        <Pressable
          style={[styles.clearButton, { backgroundColor: `${colors.error}20` }]}
          onPress={handleClearHistory}
        >
          <Text style={[styles.clearText, { color: colors.error }]}>
            {t("common.clearAll", "Clear All")}
          </Text>
        </Pressable>
      );
    }
    return <View style={styles.headerSpacer} />;
  }, [hasHistory, colors.error, handleClearHistory]);

  return (
    <View style={containerStyle}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={headerTitleStyle}>{t("common.history", "History")}</Text>
        {renderRightHeader}
      </View>

      {!hasHistory ? (
        <View style={styles.empty}>
          <Ionicons name="time-outline" size={48} color={colors.textTertiary} />
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            {t("history.emptyTitle", "No conversions yet")}
          </Text>
          <Text style={[styles.emptySubtext, { color: colors.textTertiary }]}>
            {t(
              "history.emptySubtext",
              "Your conversion history will appear here",
            )}
          </Text>
        </View>
      ) : (
        <SectionList
          sections={grouped}
          keyExtractor={keyExtractor}
          renderSectionHeader={renderSectionHeader}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: insets.bottom + 80 },
          ]}
          stickySectionHeadersEnabled={false}
        />
      )}

      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <AdBanner />
      </View>


    </View>
  );
};

export default HistoryScreen;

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
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT.bold,
    textAlign: "center",
  },
  headerSpacer: {
    width: 40,
  },
  clearButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
  },
  clearText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT.medium,
  },
  listContent: {
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT.semibold,
    textTransform: "uppercase",
    letterSpacing: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.md,
  },
  emptyText: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT.semibold,
  },
  emptySubtext: {
    fontSize: FONT_SIZE.sm,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    backgroundColor: "transparent",
  },
});
