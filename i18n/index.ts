import * as Localization from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { APP_CONFIG } from "../constants/config";

import en from "../locales/en.json";
import es from "../locales/es.json";
import ur from "../locales/ur.json";
import sd from "../locales/sd.json";
import hi from "../locales/hi.json";
import ar from "../locales/ar.json";
import zh from "../locales/zh.json";
import bn from "../locales/bn.json";

const resources = {
  en: { translation: en },
  es: { translation: es },
  ur: { translation: ur },
  sd: { translation: sd },
  hi: { translation: hi },
  ar: { translation: ar },
  zh: { translation: zh },
  bn: { translation: bn },
};

i18n.use(initReactI18next).init({
  compatibilityJSON: "v4",
  resources,
  lng:
    APP_CONFIG.defaultLanguage ||
    Localization.getLocales()[0]?.languageCode ||
    "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
