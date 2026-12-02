import { AdBanner } from "@/components/AdBanner";
import { LanguagePicker } from "@/components/LanguagePicker";
import { ThemeToggle } from "@/components/ThemeToggle";
import { APP_NAME, FONT, FONT_SIZE, RADIUS, SPACING } from "@/constants/colors";
import { usePurchase } from "@/context/PurchaseContext";
import { useTheme } from "@/context/ThemeContext";
import { clearAllData } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const APP_VERSION = "1.0.0";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.anwersolangi.convertix";
const PRIVACY_POLICY_URL = "https://apps.anwersolangi.com/convertix/privacy";
const TERMS_URL = "https://apps.anwersolangi.com/convertix/terms";
const ABOUT_URL = "https://anwersolangi.com";
const HIRE_URL = "https://anwersolangi.com/#contact";

type RowProps = {
  icon: string;
  label: string;
  onPress: () => void;
  tint?: string;
  delay?: number;
  chevron?: boolean;
  destructive?: boolean;
};

const SettingsRow = ({
  icon,
  label,
  onPress,
  tint,
  delay = 0,
  chevron = true,
  destructive = false,
}: RowProps) => {
  const { colors } = useTheme();

  const handlePress = useCallback(() => {
    onPress();
  }, [onPress]);

  const iconColor = destructive ? colors.error : (tint ?? colors.accent);
  const labelColor = destructive ? colors.error : colors.text;

  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()}>
      <Pressable
        style={({ pressed }) => [
          styles.row,
          { backgroundColor: colors.surface, opacity: pressed ? 0.7 : 1 },
        ]}
        onPress={handlePress}
      >
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor: destructive
                ? `${colors.error}18`
                : `${iconColor}18`,
            },
          ]}
        >
          <Ionicons name={icon as any} size={18} color={iconColor} />
        </View>
        <Text style={[styles.rowLabel, { color: labelColor }]}>{label}</Text>
        {chevron && (
          <Ionicons
            name="chevron-forward"
            size={16}
            color={colors.textTertiary}
          />
        )}
      </Pressable>
    </Animated.View>
  );
};

type SectionProps = {
  title: string;
  children: React.ReactNode;
  delay?: number;
};

const Section = ({ title, children, delay = 0 }: SectionProps) => {
  const { colors } = useTheme();
  return (
    <Animated.View
      entering={FadeInDown.delay(delay).springify()}
      style={styles.section}
    >
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
        {title}
      </Text>
      <View style={styles.sectionBody}>{children}</View>
    </Animated.View>
  );
};

const SettingsScreen = () => {
  const { t, i18n } = useTranslation();
  const [languageVisible, setLanguageVisible] = useState(false);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { isSubscribed } = usePurchase();

  const handleBack = useCallback(() => router.back(), [router]);

  const openLink = useCallback((url: string) => {
    Linking.openURL(url);
  }, []);

  const handleShare = useCallback(async () => {
    try {
      await Share.share({
        message: `Check out ${APP_NAME} — a fast, clean unit & currency converter.\n${PLAY_STORE_URL}`,
      });
    } catch {}
  }, []);

  const handleRate = useCallback(() => {
    Linking.openURL(PLAY_STORE_URL);
  }, []);

  const handleWipeData = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      t("settings.wipeDataTitle", "Wipe All Data"),
      t(
        "settings.wipeDataMessage",
        "This will permanently delete your history, favorites, and preferences. This cannot be undone.",
      ),
      [
        { text: t("common.cancel", "Cancel"), style: "cancel" },
        {
          text: t("settings.wipeDataAction", "Wipe"),
          style: "destructive",
          onPress: () => {
            clearAllData();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          },
        },
      ],
    );
  }, [t]);

  const handleLanguage = useCallback(() => {
    setLanguageVisible(true);
  }, []);

  const containerStyle = useMemo(
    () => [
      styles.container,
      { paddingTop: insets.top, backgroundColor: colors.background },
    ],
    [insets.top, colors.background],
  );

  return (
    <View style={containerStyle}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {t("settings.title")}
        </Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        <Animated.View entering={FadeInDown.delay(50).springify()}>
          <ThemeToggle />
        </Animated.View>

        {!isSubscribed && (
          <Animated.View
            entering={FadeInDown.delay(70).springify()}
            style={styles.premiumBanner}
          >
            <Pressable
              style={({ pressed }) => [
                styles.premiumCard,
                { opacity: pressed ? 0.85 : 1 },
              ]}
              onPress={() => {
                router.push("/paywall");
              }}
            >
              <Ionicons name="star" size={22} color="#fff" />
              <View style={{ flex: 1 }}>
                <Text style={styles.premiumCardTitle}>
                  {t("settings.goPremium", "Go Ad-Free")}
                </Text>
                <Text style={styles.premiumCardSub}>
                  {t("settings.goPremiumSub", "Remove all ads · $0.99/mo")}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color="rgba(255,255,255,0.7)"
              />
            </Pressable>
          </Animated.View>
        )}

        <Section title={t("settings.sectionAbout", "About")} delay={100}>
          <SettingsRow
            icon="person-outline"
            label={t("settings.aboutDeveloper", "About Developer")}
            onPress={() => openLink(ABOUT_URL)}
            delay={110}
          />
          <SettingsRow
            icon="briefcase-outline"
            label={t("settings.hireMe", "Hire Me")}
            onPress={() => openLink(HIRE_URL)}
            delay={120}
          />
        </Section>

        <Section title={t("settings.sectionApp", "App")} delay={160}>
          <SettingsRow
            icon="language-outline"
            label={t("settings.changeLanguage") || "Change Language"}
            onPress={handleLanguage}
            delay={165}
          />
          <SettingsRow
            icon="share-social-outline"
            label={t("settings.shareApp", "Share App")}
            onPress={handleShare}
            delay={170}
          />
          <SettingsRow
            icon="star-outline"
            label={t("settings.rateApp", "Rate on Play Store")}
            onPress={handleRate}
            delay={180}
          />
        </Section>

        <Section title={t("settings.sectionLegal", "Legal")} delay={220}>
          <SettingsRow
            icon="shield-checkmark-outline"
            label={t("settings.privacyPolicy", "Privacy Policy")}
            onPress={() => openLink(PRIVACY_POLICY_URL)}
            delay={230}
          />
          <SettingsRow
            icon="document-text-outline"
            label={t("settings.terms", "Terms & Conditions")}
            onPress={() => openLink(TERMS_URL)}
            delay={240}
          />
          <SettingsRow
            icon="information-circle-outline"
            label={t("settings.aboutUs", "About Us")}
            onPress={() => openLink(ABOUT_URL)}
            delay={250}
          />
        </Section>

        <Section title={t("settings.sectionData", "Data")} delay={290}>
          <SettingsRow
            icon="trash-outline"
            label={t("settings.wipeDataTitle", "Wipe All Data")}
            onPress={handleWipeData}
            chevron={false}
            destructive
            delay={300}
          />
        </Section>

        <Animated.View
          entering={FadeInDown.delay(340).springify()}
          style={styles.versionBlock}
        >
          <Text style={[styles.appName, { color: colors.textTertiary }]}>
            {APP_NAME}
          </Text>
          <Text style={[styles.version, { color: colors.textTertiary }]}>
            Version {APP_VERSION}
          </Text>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <AdBanner />
      </View>

      <LanguagePicker
        visible={languageVisible}
        onClose={() => setLanguageVisible(false)}
      />
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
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
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  section: {
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT.semibold,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  sectionBody: {
    gap: SPACING.xs,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    gap: SPACING.md,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.medium,
  },
  versionBlock: {
    alignItems: "center",
    marginTop: SPACING.xl,
    gap: 4,
  },
  appName: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT.bold,
    letterSpacing: 1,
  },
  version: {
    fontSize: FONT_SIZE.xs,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    backgroundColor: "transparent",
  },
  premiumBanner: {
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  premiumCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    backgroundColor: "#E1A140",
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  premiumCardTitle: {
    color: "#fff",
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.bold,
  },
  premiumCardSub: {
    color: "rgba(255,255,255,0.8)",
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
});
