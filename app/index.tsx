import { AdBanner } from "@/components/AdBanner";
import { CategoryGrid } from "@/components/CategoryGrid";
import {
  APP_NAME,
  CATEGORY_COLORS,
  FONT,
  FONT_SIZE,
  RADIUS,
  SPACING,
} from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { categories, Category } from "@/data/units";
import { useHistory } from "@/hooks/useHistory";
import { HistoryEntry } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const { recent, refresh } = useHistory();

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const filtered = useMemo(() => {
    if (!search.trim()) return categories;
    const q = search.toLowerCase();
    return categories.filter((c) => c.name.toLowerCase().includes(q));
  }, [search]);

  const handleCategorySelect = useCallback(
    (category: Category) => {
      if (category.id === "currency") {
        router.push("/currency");
      } else {
        router.push({
          pathname: "/converter",
          params: { categoryId: category.id },
        });
      }
    },
    [router],
  );

  const handleFavoritesPress = useCallback(() => {
    router.push("/favorites");
  }, [router]);

  const handleHistoryPress = useCallback(() => {
    router.push("/history");
  }, [router]);

  const handleRecentPress = useCallback(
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

  const searchContainerStyle = useMemo(
    () => [
      styles.searchContainer,
      { backgroundColor: colors.glass, borderColor: colors.glassBorder },
    ],
    [colors.glass, colors.glassBorder],
  );

  const searchInputStyle = useMemo(
    () => [styles.searchInput, { color: colors.text }],
    [colors.text],
  );

  const iconButtonStyle = useMemo(
    () => [
      styles.iconButton,
      { backgroundColor: colors.glass, borderColor: colors.glassBorder },
    ],
    [colors.glass, colors.glassBorder],
  );

  const sectionTitleStyle = useMemo(
    () => [styles.sectionTitle, { color: colors.textSecondary }],
    [colors.textSecondary],
  );



  return (
    <View style={containerStyle}>
      <View style={styles.header}>
        <Animated.View entering={FadeInDown.delay(0).springify()}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <View
              style={{
                width: 4,
                height: 24,
                borderRadius: 2,
                backgroundColor: colors.accent,
              }}
            />
            <Text
              style={{
                color: colors.text,
                fontSize: 22,
                fontWeight: "700",
              }}
            >
              {APP_NAME}
            </Text>
          </View>
        </Animated.View>
        <View style={styles.headerButtons}>
          <Pressable style={iconButtonStyle} onPress={handleFavoritesPress}>
            <Ionicons
              name="heart-outline"
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
          <Pressable style={iconButtonStyle} onPress={handleHistoryPress}>
            <Ionicons
              name="time-outline"
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
          <Pressable
            style={iconButtonStyle}
            onPress={() => router.push("/settings")}
          >
            <Ionicons
              name="settings-outline"
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 80 }, // Banner height + padding
        ]}
      >
        <Animated.View
          entering={FadeInDown.delay(100).springify()}
          style={searchContainerStyle}
        >
          <Ionicons name="search" size={18} color={colors.textTertiary} />
          <TextInput
            style={searchInputStyle}
            placeholder={t("common.searchCategories", "Search categories...")}
            placeholderTextColor={colors.textTertiary}
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")} style={{ padding: 4 }}>
              <Ionicons
                name="close-circle"
                size={18}
                color={colors.textTertiary}
              />
            </Pressable>
          )}
        </Animated.View>

        {recent.length > 0 && !search && (
          <View style={styles.recentSection}>
            <Animated.View entering={FadeInDown.delay(150).springify()}>
              <Text style={sectionTitleStyle}>
                {t("common.recentConversions", "Recent Conversions")}
              </Text>
            </Animated.View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recentScroll}
              snapToInterval={150 + SPACING.sm}
              decelerationRate="fast"
            >
              {recent.map((item, index) => {
                const cardColor =
                  CATEGORY_COLORS[item.categoryId] ?? colors.accent;
                const recentCardStyle = [
                  styles.recentCard,
                  {
                    backgroundColor: colors.glass,
                    borderColor: colors.glassBorder,
                  },
                ];
                const recentResultStyle = [
                  styles.recentResult,
                  { color: cardColor },
                ];
                const dotStyle = [
                  styles.recentDot,
                  { backgroundColor: cardColor },
                ];

                const handlePress = () => handleRecentPress(item);

                return (
                  <Animated.View
                    key={item.id}
                    entering={FadeInDown.delay(200 + index * 50).springify()}
                  >
                    <Pressable style={recentCardStyle} onPress={handlePress}>
                      <View style={dotStyle} />
                      <Text
                        style={[styles.recentText, { color: colors.text }]}
                        numberOfLines={1}
                      >
                        {item.fromLabel}
                      </Text>
                      <Text
                        style={[
                          styles.recentArrow,
                          { color: colors.textTertiary },
                        ]}
                      >
                        ↓
                      </Text>
                      <Text style={recentResultStyle} numberOfLines={1}>
                        {item.toLabel}
                      </Text>
                    </Pressable>
                  </Animated.View>
                );
              })}
            </ScrollView>
          </View>
        )}

        <View style={styles.categoriesSection}>
          {!search && (
            <Animated.View entering={FadeInDown.delay(200).springify()}>
              <Text style={sectionTitleStyle}>
                {t("common.categories", "Categories")}
              </Text>
            </Animated.View>
          )}
          <CategoryGrid categories={filtered} onSelect={handleCategorySelect} />
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <AdBanner />
      </View>


    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  headerButtons: {
    flexDirection: "row",
    gap: SPACING.xs,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    paddingBottom: SPACING.lg,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginHorizontal: SPACING.lg,
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    paddingVertical: SPACING.md,
  },
  recentSection: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT.semibold,
    textTransform: "uppercase",
    letterSpacing: 1,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  recentScroll: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  recentCard: {
    borderRadius: RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    width: 150,
    alignItems: "flex-start",
  },
  recentDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginBottom: SPACING.sm,
  },
  recentText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT.medium,
  },
  recentArrow: {
    fontSize: FONT_SIZE.xs,
    marginVertical: 2,
  },
  recentResult: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT.bold,
  },
  categoriesSection: {
    flex: 1,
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
