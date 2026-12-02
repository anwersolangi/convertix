export const REVENUECAT_CONFIG = {
  /**
   * Replace these with your actual RevenueCat API keys from the RevenueCat dashboard.
   * Android key: Project Settings → API Keys → Public app-specific keys (Android)
   * iOS key:     Project Settings → API Keys → Public app-specific keys (iOS)
   */
  androidApiKey: "goog_jweiGelPQiVWwHoZKxgLleUUltV",
  iosApiKey: "test_YokjWRwaJPCnWIKcSHiGbQcTJZu",

  /**
   * The entitlement identifier you set up in RevenueCat dashboard (e.g. "ad_free")
   */
  entitlementId: "ad_free",

  /**
   * Product identifiers — must match the product IDs in the stores and RevenueCat.
   * Suggested IDs: convertix_adfree_monthly / convertix_adfree_yearly
   */
  monthlyProductId: "convertix_adfree_monthly:adfree-monthly",
  yearlyProductId: "convertix_adfree_yearly:adfree-yearly",

  /**
   * Hardcoded fallback prices shown before RevenueCat loads.
   */
  monthlyFallbackPrice: "$0.99",
  yearlyFallbackPrice: "$7.99",
  yearlySaving: "33%",
};

export const APP_CONFIG = {
  /**
   * General App Information
   */
  appName: "ConvertiX",
  supportEmail: "me@anwersolangi.com",
  websiteUrl: "https://apps.anwersolangi.com/convertix",

  /**
   * Internationalization (i18n) settings
   * Available languages depend on the `locales/` directory.
   */
  defaultLanguage: "en",

  /**
   * General UI settings
   */
  defaultTheme: "system",

  /**
   * Feature Toggles
   */
  enableAds: true,
  enablePremiumFeatures: true,
};

export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "ur", name: "اردو" },
  { code: "sd", name: "سنڌي" },
  { code: "hi", name: "हिन्दी" },
  { code: "ar", name: "العربية" },
  { code: "zh", name: "中文" },
  { code: "bn", name: "বাংলা" },
];
