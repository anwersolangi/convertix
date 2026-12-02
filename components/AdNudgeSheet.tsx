import { FONT, FONT_SIZE, RADIUS, SPACING } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { setAdHiddenUntil } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

export const AdNudgeSheet = ({
  visible,
  onClose,
  onHideAd,
}: {
  visible: boolean;
  onClose: () => void;
  onHideAd: () => void;
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const router = useRouter();
  const sheetRef = useRef<BottomSheetModal>(null);

  const snapPoints = useMemo(() => ["45%"], []);

  useEffect(() => {
    if (visible) {
      sheetRef.current?.present();
    } else {
      sheetRef.current?.dismiss();
    }
  }, [visible]);

  const handleDismiss = useCallback(() => {
    onClose();
  }, [onClose]);

  const handleGoPremium = useCallback(() => {
    sheetRef.current?.dismiss();
    router.push("/paywall");
  }, [router]);

  const handleMaybeLater = useCallback(() => {
    const hideUntil = Date.now() + 15 * 60 * 1000; // 15 minutes
    setAdHiddenUntil(hideUntil);
    onHideAd();
    sheetRef.current?.dismiss();
  }, [onHideAd]);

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

  return (
    <BottomSheetModal
      ref={sheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      onDismiss={handleDismiss}
      backdropComponent={renderBackdrop}
      backgroundStyle={{ backgroundColor: colors.surface }}
      handleIndicatorStyle={{ backgroundColor: colors.textTertiary }}
    >
      <BottomSheetView style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: `${colors.accent}18` }]}>
          <Ionicons name="star" size={40} color={colors.accent} />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>
          {t("adBanner.nudgeTitle")}
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {t("adBanner.nudgeSubtitle")}
        </Text>

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, styles.primaryButton, { backgroundColor: colors.accent }]}
            onPress={handleGoPremium}
          >
            <Text style={styles.primaryButtonText}>{t("adBanner.nudgeCTA")}</Text>
          </Pressable>

          <Pressable
            style={[styles.button, { backgroundColor: colors.surfaceLight }]}
            onPress={handleMaybeLater}
          >
            <Text style={[styles.secondaryButtonText, { color: colors.text }]}>
              {t("adBanner.nudgeCancel")}
            </Text>
          </Pressable>
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: SPACING.lg,
    alignItems: "center",
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT.bold,
    textAlign: "center",
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZE.md,
    textAlign: "center",
    marginBottom: SPACING.xl,
    lineHeight: 22,
    paddingHorizontal: SPACING.md,
  },
  actions: {
    width: "100%",
    gap: SPACING.sm,
  },
  button: {
    width: "100%",
    height: 56,
    borderRadius: RADIUS.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.bold,
  },
  secondaryButtonText: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT.semibold,
  },
});
