import {
  CATEGORY_COLORS,
  FONT,
  FONT_SIZE,
  RADIUS,
  SPACING,
} from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useFavorites } from "@/hooks/useFavorites";
import { FavoriteEntry } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const FavoritesScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { favorites, refresh, remove } = useFavorites();

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handlePress = useCallback(
    (item: FavoriteEntry) => {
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



  const renderItem = useCallback(
    ({ item, index }: { item: FavoriteEntry; index: number }) => {
      const itemColor = CATEGORY_COLORS[item.categoryId] ?? colors.accent;
      const cardStyle = [
        styles.card,
        { backgroundColor: colors.glass, borderColor: colors.glassBorder },
      ];
      const dotStyle = [styles.colorDot, { backgroundColor: itemColor }];
      const arrowStyle = [styles.arrow, { color: itemColor }];
      const removeStyle = [
        styles.categoryLabel,
        { color: colors.textTertiary },
      ];
      const pairStyle = [styles.pairText, { color: colors.text }];

      const handleItemPress = () => handlePress(item);
      const handleRemove = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        remove(item.id);
      };

      const categoryLabel = t(`categories.${item.categoryId}`, { 
        defaultValue: item.categoryId.charAt(0).toUpperCase() + item.categoryId.slice(1)
      });

      return (
        <Animated.View entering={FadeInDown.delay(index * 50).springify()}>
          <Pressable style={cardStyle} onPress={handleItemPress}>
            <View style={dotStyle} />
            <View style={styles.cardContent}>
              <Text style={removeStyle}>{categoryLabel}</Text>
              <Text style={pairStyle}>
                {item.fromLabel}
                <Text style={arrowStyle}> ⇄ </Text>
                {item.toLabel}
              </Text>
            </View>
            <Pressable style={styles.removeButton} onPress={handleRemove}>
              <Ionicons name="close" size={18} color={colors.textTertiary} />
            </Pressable>
          </Pressable>
        </Animated.View>
      );
    },
    [handlePress, remove, colors],
  );

  const keyExtractor = useCallback((item: FavoriteEntry) => item.id, []);

  return (
    <View style={containerStyle}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {t("common.favorites", "Favorites")}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      {favorites.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={48} color={colors.textTertiary} />
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            {t("favorites.emptyTitle", "No favorites yet")}
          </Text>
          <Text style={[styles.emptySubtext, { color: colors.textTertiary }]}>
            {t("favorites.emptySubtext", "Star a conversion pair to pin it here")}
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: insets.bottom + SPACING.lg },
          ]}
        />
      )}


    </View>
  );
};

export default FavoritesScreen;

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
  listContent: {
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  colorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  cardContent: {
    flex: 1,
  },
  categoryLabel: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT.medium,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  pairText: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.medium,
  },
  arrow: {
    fontWeight: FONT.bold,
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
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
    textAlign: "center",
    paddingHorizontal: SPACING.xxl,
  },
});
