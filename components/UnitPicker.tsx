import { FONT, FONT_SIZE, RADIUS, SPACING } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { Unit } from "@/data/units";
import { Ionicons } from "@expo/vector-icons";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Easing } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type UnitPickerProps = {
  visible: boolean;
  units: Unit[];
  selectedUnit: Unit;
  categoryColor: string;
  onSelect: (unit: Unit) => void;
  onClose: () => void;
  title?: string;
};

export const UnitPicker = ({
  visible,
  units,
  selectedUnit,
  categoryColor,
  onSelect,
  onClose,
  title,
}: UnitPickerProps) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [search, setSearch] = useState("");
  const sheetRef = useRef<BottomSheet>(null);

  const snapPoints = useMemo(() => ["70%"], []);

  const animationConfigs = useMemo(
    () => ({
      duration: 320,
      easing: Easing.out(Easing.cubic),
    }),
    [],
  );

  const filtered = useMemo(() => {
    if (!search.trim()) return units;
    const q = search.toLowerCase();
    return units.filter(
      (u) =>
        t(`units.${u.id}`, { defaultValue: u.name }).toLowerCase().includes(q) ||
        u.symbol.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q),
    );
  }, [units, search, t]);

  const handleSelect = useCallback(
    (unit: Unit) => {
      onSelect(unit);
      setSearch("");
      onClose();
    },
    [onSelect, onClose],
  );

  const handleDismiss = useCallback(() => {
    setSearch("");
    onClose();
  }, [onClose]);

  const handleChange = useCallback(
    (index: number) => {
      if (index === -1) handleDismiss();
    },
    [handleDismiss],
  );

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
        pressBehavior="close"
      />
    ),
    [],
  );

  const renderItem = useCallback(
    ({ item }: { item: Unit }) => {
      const isSelected = item.id === selectedUnit.id;
      return (
        <Pressable
          style={[
            styles.item,
            isSelected && { backgroundColor: `${categoryColor}18` },
          ]}
          onPress={() => handleSelect(item)}
        >
          <View style={styles.itemLeft}>
            <View
              style={[
                styles.symbolBadge,
                { backgroundColor: `${categoryColor}18` },
              ]}
            >
              <Text style={[styles.itemSymbol, { color: categoryColor }]}>
                {item.symbol}
              </Text>
            </View>
            <Text style={[styles.itemName, { color: colors.text }]}>
              {t(`units.${item.id}`, { defaultValue: item.name })}
            </Text>
          </View>
          {isSelected && (
            <Ionicons name="checkmark" size={20} color={categoryColor} />
          )}
        </Pressable>
      );
    },
    [selectedUnit.id, categoryColor, handleSelect, colors.text],
  );

  const keyExtractor = useCallback((item: Unit) => item.id, []);

  return (
    <BottomSheet
      ref={sheetRef}
      index={visible ? 0 : -1}
      snapPoints={snapPoints}
      enablePanDownToClose
      animationConfigs={animationConfigs}
      onChange={handleChange}
      backdropComponent={renderBackdrop}
      backgroundStyle={{ backgroundColor: colors.surface }}
      handleIndicatorStyle={{ backgroundColor: colors.textTertiary }}
    >
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <Text style={[styles.title, { color: colors.text }]}>
          {title || t("unitPicker.title")}
        </Text>
        <View
          style={[
            styles.searchContainer,
            { backgroundColor: colors.background },
          ]}
        >
          <Ionicons name="search" size={18} color={colors.textTertiary} />
          <BottomSheetTextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder={t("unitPicker.searchPlaceholder")}
            placeholderTextColor={colors.textTertiary}
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
            </Pressable>
          )}
        </View>
      </View>

      <BottomSheetFlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + SPACING.md },
        ]}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
              {t("unitPicker.noResults")}
            </Text>
          </View>
        }
      />
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xs,
    paddingBottom: SPACING.sm,
    zIndex: 1,
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT.bold,
    marginBottom: SPACING.md,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.xs,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    paddingVertical: SPACING.md,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xs,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.xs,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    flex: 1,
  },
  symbolBadge: {
    width: 48,
    height: 36,
    borderRadius: RADIUS.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  itemSymbol: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT.bold,
  },
  itemName: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.regular,
    flex: 1,
  },
  emptyContainer: {
    paddingVertical: SPACING.xl,
    alignItems: "center",
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
  },
});
