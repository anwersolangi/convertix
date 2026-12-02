import { FONT, FONT_SIZE, RADIUS, SPACING } from "@/constants/colors";
import { LANGUAGES } from "@/constants/config";
import { useTheme } from "@/context/ThemeContext";
import { setOnboardingComplete } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OnboardingScreen() {
  const { t, i18n } = useTranslation();
  const { colors } = useTheme();
  const [selectedLanguage, setSelectedLanguage] = useState(i18n.language);

  const handleLanguageSelect = useCallback(
    (code: string) => {
      setSelectedLanguage(code);
      i18n.changeLanguage(code);
    },
    [i18n],
  );

  const renderLanguageItem = useCallback(
    ({ item }: { item: LanguageType }) => (
      <LanguageItem
        item={item}
        isSelected={selectedLanguage === item.code}
        onSelect={handleLanguageSelect}
        colors={colors}
      />
    ),
    [selectedLanguage, handleLanguageSelect, colors],
  );

  const handleComplete = () => {
    setOnboardingComplete(true);
    router.replace("/");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.welcome, { color: colors.text }]}>
          {t("onboarding.welcome") || "Welcome to ConvertiX"}
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {t("onboarding.subtitle") ||
            "Please select your language to continue"}
        </Text>
      </View>

      <FlatList
        data={LANGUAGES}
        keyExtractor={(item) => item.code}
        contentContainerStyle={styles.listContainer}
        renderItem={renderLanguageItem}
      />

      <View style={styles.footer}>
        <Pressable
          onPress={handleComplete}
          style={[styles.button, { backgroundColor: colors.accent }]}
        >
          <Text style={styles.buttonText}>
            {t("onboarding.getStarted") || "Get Started"}
          </Text>
          <Ionicons name="arrow-forward" size={20} color={colors.white} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

type LanguageType = {
  code: string;
  name: string;
};

function LanguageItem({
  item,
  isSelected,
  onSelect,
  colors,
}: {
  item: LanguageType;
  isSelected: boolean;
  onSelect: (code: string) => void;
  colors: any;
}) {
  const themed = useMemo(
    () =>
      StyleSheet.create({
        item: {
          borderBottomColor: colors.border,
        },
        itemSelected: {
          backgroundColor: `${colors.accent}18`,
          borderColor: colors.accent,
          borderWidth: 1,
          borderBottomColor: colors.accent,
        },
        name: {
          color: isSelected ? colors.accent : colors.text,
        },
      }),
    [colors, isSelected],
  );

  return (
    <Pressable
      onPress={() => onSelect(item.code)}
      style={[styles.item, themed.item, isSelected && themed.itemSelected]}
    >
      <Text style={[styles.languageName, themed.name]}>{item.name}</Text>
      {isSelected && (
        <Ionicons name="checkmark-circle" size={24} color={colors.accent} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: SPACING.xl,
    paddingTop: SPACING.xxl,
    alignItems: "center",
  },
  welcome: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT.bold,
    textAlign: "center",
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZE.md,
    textAlign: "center",
    marginBottom: SPACING.lg,
  },
  listContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.sm,
  },
  languageName: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT.semibold,
    writingDirection: "auto",
  },
  footer: {
    padding: SPACING.xl,
    paddingBottom: SPACING.xxl,
  },
  button: {
    flexDirection: "row",
    height: 60,
    borderRadius: RADIUS.xl,
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
  },
  buttonText: {
    color: "#fff",
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT.bold,
  },
});
