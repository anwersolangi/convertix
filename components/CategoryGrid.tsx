import {
  ANIMATION,
  FONT,
  FONT_SIZE,
  RADIUS,
  SHADOW,
  SPACING,
} from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { Category } from "@/data/units";
import { Ionicons } from "@expo/vector-icons";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = (SCREEN_WIDTH - SPACING.lg * 2 - SPACING.md) / 2;

type CategoryGridProps = {
  categories: Category[];
  onSelect: (category: Category) => void;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const CategoryIcon = ({
  iconId,
  color,
  size = 28,
}: {
  iconId: string;
  color: string;
  size?: number;
}) => {
  const icons: Record<string, React.ReactNode> = {
    currency: <Ionicons name="cash-outline" size={size} color={color} />,
    length: <Ionicons name="resize-outline" size={size} color={color} />,
    weight: <Ionicons name="barbell-outline" size={size} color={color} />,
    temperature: <Ionicons name="thermometer-outline" size={size} color={color} />,
    area: <Ionicons name="grid-outline" size={size} color={color} />,
    volume: <Ionicons name="beaker-outline" size={size} color={color} />,
    speed: <Ionicons name="speedometer-outline" size={size} color={color} />,
    time: <Ionicons name="time-outline" size={size} color={color} />,
    data: <Ionicons name="server-outline" size={size} color={color} />,
    pressure: <Ionicons name="speedometer" size={size} color={color} />,
    energy: <Ionicons name="flash-outline" size={size} color={color} />,
    angle: <Ionicons name="pie-chart-outline" size={size} color={color} />,
    frequency: <Ionicons name="pulse-outline" size={size} color={color} />,
    fuel: <Ionicons name="flame-outline" size={size} color={color} />,
    cooking: <Ionicons name="restaurant-outline" size={size} color={color} />,
  };
  return <>{icons[iconId] ?? icons["length"]}</>;
};

const CategoryCard = ({
  category,
  index,
  onPress,
}: {
  category: Category;
  index: number;
  onPress: () => void;
}) => {
  const { colors } = useTheme();
  const { t, i18n } = useTranslation();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  }, [scale]);

  const cardStyle = [
    styles.card,
    { backgroundColor: colors.glass, borderColor: colors.glassBorder },
    animatedStyle,
  ];

  const accentStyle = [
    styles.accentBorder,
    { backgroundColor: category.color },
  ];
  const iconBgStyle = [
    styles.iconContainer,
    { backgroundColor: `${category.color}15` },
  ];
  const titleStyle = [styles.cardTitle, { color: colors.text }];
  const subtitleStyle = [styles.cardSubtitle, { color: colors.textSecondary }];
  
  const categoryName = t(`categories.${category.id}`, category.name);
  const unitCount = category.id === "currency"
      ? t("common.currencyCount", "170+ currencies")
      : t("common.unitCount", { count: category.units.length, defaultValue: `${category.units.length} units` });

  return (
    <Animated.View
      entering={FadeInDown.delay(index * ANIMATION.staggerDelay)
        .springify()
        .damping(15)
        .stiffness(150)}
    >
      <AnimatedPressable
        style={cardStyle}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <View style={accentStyle} />
        <View style={styles.cardContent}>
          <View style={iconBgStyle}>
            <CategoryIcon iconId={category.icon} color={category.color} />
          </View>
          <Text style={titleStyle}>{categoryName}</Text>
          <Text style={subtitleStyle}>{unitCount}</Text>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
};

export const CategoryGrid = ({ categories, onSelect }: CategoryGridProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  if (categories.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          {t("common.noCategories", "No categories found")}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.grid}>
      {categories.map((category, index) => {
        const handlePress = () => onSelect(category);
        return (
          <CategoryCard
            key={category.id}
            category={category}
            index={index}
            onPress={handlePress}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginBottom: SPACING.md,
    overflow: "hidden",
    ...SHADOW.card,
  },
  accentBorder: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    borderTopLeftRadius: RADIUS.lg,
    borderBottomLeftRadius: RADIUS.lg,
  },
  cardContent: {
    padding: SPACING.md,
    paddingLeft: SPACING.lg,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.sm,
  },
  cardTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.semibold,
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT.regular,
  },
  emptyContainer: {
    paddingVertical: SPACING.xxl,
    alignItems: "center",
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.medium,
  },
});
