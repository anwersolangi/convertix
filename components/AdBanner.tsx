import { getBannerAdId } from "@/constants/admob";
import { RADIUS, SPACING } from "@/constants/colors";
import { APP_CONFIG } from "@/constants/config";
import { usePurchase } from "@/context/PurchaseContext";
import { useTheme } from "@/context/ThemeContext";
import { getAdHiddenUntil } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { BannerAd, BannerAdSize } from "react-native-google-mobile-ads";
import { AdNudgeSheet } from "./AdNudgeSheet";

export const AdBanner = () => {
  const { isSubscribed } = usePurchase();
  const { colors } = useTheme();
  const [isHidden, setIsHidden] = useState(true);
  const [nudgeVisible, setNudgeVisible] = useState(false);

  useEffect(() => {
    const checkHidden = () => {
      const until = getAdHiddenUntil();
      if (until && until > Date.now()) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
    };

    checkHidden();
  }, []);

  const handleClose = useCallback(() => {
    setNudgeVisible(true);
  }, []);

  if (!APP_CONFIG.enableAds || isSubscribed || isHidden) return null;

  return (
    <View style={styles.container}>
      <View style={styles.bannerWrapper}>
        <BannerAd
          unitId={getBannerAdId()}
          size={BannerAdSize.LARGE_ANCHORED_ADAPTIVE_BANNER}
          requestOptions={{ requestNonPersonalizedAdsOnly: true }}
        />
        <Pressable
          style={[styles.closeButton, { backgroundColor: colors.surface }]}
          onPress={handleClose}
        >
          <Ionicons name="close" size={16} color={colors.textSecondary} />
        </Pressable>
      </View>

      <AdNudgeSheet
        visible={nudgeVisible}
        onClose={() => setNudgeVisible(false)}
        onHideAd={() => setIsHidden(true)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: SPACING.xs,
    width: "100%",
  },
  bannerWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  closeButton: {
    position: "absolute",
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
