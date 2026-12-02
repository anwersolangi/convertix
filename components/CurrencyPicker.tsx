import {
  CATEGORY_COLORS,
  FONT,
  FONT_SIZE,
  RADIUS,
  SPACING,
} from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { Currency, POPULAR_CURRENCIES } from "@/data/currencies";
import { Ionicons } from "@expo/vector-icons";
import {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Easing } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type CurrencyPickerProps = {
  visible: boolean;
  currencies: Currency[];
  selectedCode: string;
  onSelect: (currency: Currency) => void;
  onClose: () => void;
};

export const CurrencyPicker = ({
  visible,
  currencies,
  selectedCode,
  onSelect,
  onClose,
}: CurrencyPickerProps) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [search, setSearch] = useState("");
  const color = CATEGORY_COLORS.currency;
  const sheetRef = useRef<BottomSheetModal>(null);

  const snapPoints = useMemo(() => ["75%"], []);

  const animationConfigs = useMemo(
    () => ({
      duration: 380,
      easing: Easing.out(Easing.exp),
    }),
    [],
  );

  useEffect(() => {
    if (visible) {
      sheetRef.current?.present();
    } else {
      sheetRef.current?.dismiss();
    }
  }, [visible]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (q) {
      return currencies.filter(
        (c) =>
          c.code.toLowerCase().includes(q) ||
          t(`currencies.${c.code}`, { defaultValue: c.name }).toLowerCase().includes(q),
      );
    }
    return [
      ...currencies
        .filter((c) => POPULAR_CURRENCIES.includes(c.code))
        .sort(
          (a, b) =>
            POPULAR_CURRENCIES.indexOf(a.code) -
            POPULAR_CURRENCIES.indexOf(b.code),
        ),
      ...currencies.filter((c) => !POPULAR_CURRENCIES.includes(c.code)),
    ];
  }, [currencies, search]);

  const handleSelect = useCallback(
    (currency: Currency) => {
      onSelect(currency);
      setSearch("");
      sheetRef.current?.dismiss();
    },
    [onSelect],
  );

  const handleDismiss = useCallback(() => {
    setSearch("");
    onClose();
  }, [onClose]);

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
    ({ item }: { item: Currency }) => {
      const isSelected = item.code === selectedCode;
      return (
        <Pressable
          style={[styles.item, isSelected && { backgroundColor: `${color}18` }]}
          onPress={() => handleSelect(item)}
        >
          <Text style={styles.flag}>{item.flag}</Text>
          <View style={styles.itemText}>
            <Text style={[styles.code, { color }]}>{item.code}</Text>
            <Text
              style={[styles.name, { color: colors.text }]}
              numberOfLines={1}
            >
              {t(`currencies.${item.code}`, { defaultValue: item.name })}
            </Text>
          </View>
          {isSelected && (
            <Ionicons name="checkmark" size={20} color={color} />
          )}
        </Pressable>
      );
    },
    [selectedCode, color, handleSelect, colors.text],
  );

  const keyExtractor = useCallback((item: Currency) => item.code, []);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({ length: 56, offset: 56 * index, index }),
    [],
  );

  return (
    <BottomSheetModal
      ref={sheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      animationConfigs={animationConfigs}
      onDismiss={handleDismiss}
      backdropComponent={renderBackdrop}
      backgroundStyle={{ backgroundColor: colors.surface }}
      handleIndicatorStyle={{ backgroundColor: colors.textTertiary }}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
    >
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <Text style={[styles.title, { color: colors.text }]}>
          {t("currencyPicker.title")}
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
            placeholder={t("currencyPicker.searchPlaceholder")}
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
        getItemLayout={getItemLayout}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + SPACING.md },
        ]}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
              {t("currencyPicker.noResults")}
            </Text>
          </View>
        }
      />
    </BottomSheetModal>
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
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: 2,
    height: 56,
    gap: SPACING.md,
  },
  flag: { fontSize: 24, width: 32, textAlign: "center" },
  itemText: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  code: { fontSize: FONT_SIZE.md, fontWeight: FONT.bold, width: 44 },
  name: { fontSize: FONT_SIZE.sm, fontWeight: FONT.regular, flex: 1 },
  emptyContainer: {
    paddingVertical: SPACING.xl,
    alignItems: "center",
  },
  emptyText: { fontSize: FONT_SIZE.md },
});
