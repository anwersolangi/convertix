import { Platform } from "react-native";

const IS_DEV = __DEV__;

export const ADMOB_IDS = {
  banner: {
    android: "ca-app-pub-9245689738175771/5407834067",
    ios: "ca-app-pub-xxxxx/xxxxx",
    test: "ca-app-pub-3940256099942544/6300978111",
  },
  interstitial: {
    android: "ca-app-pub-9245689738175771/7374954607",
    ios: "ca-app-pub-xxxxx/xxxxx",
    test: "ca-app-pub-3940256099942544/1033173712",
  },
} as const;

export const getBannerAdId = (): string => {
  if (IS_DEV) return ADMOB_IDS.banner.test;
  return Platform.OS === "ios"
    ? ADMOB_IDS.banner.ios
    : ADMOB_IDS.banner.android;
};

export const getInterstitialAdId = (): string => {
  if (IS_DEV) return ADMOB_IDS.interstitial.test;
  return Platform.OS === "ios"
    ? ADMOB_IDS.interstitial.ios
    : ADMOB_IDS.interstitial.android;
};

export const INTERSTITIAL_FREQUENCY = 5;
