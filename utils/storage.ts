import { createMMKV } from "react-native-mmkv";

const storage = createMMKV({ id: "convertix-storage" });

const KEYS = {
  HISTORY: "conversion_history",
  FAVORITES: "favorites",
  CURRENCY_RATES: "currency_rates",
  CURRENCY_UPDATED: "currency_updated",
  CONVERSION_COUNT: "conversion_count",
  ONBOARDING_COMPLETE: "onboarding_complete",
  AD_HIDDEN_UNTIL: "ad_hidden_until",
} as const;

export type HistoryEntry = {
  id: string;
  categoryId: string;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  toValue: string;
  fromLabel: string;
  toLabel: string;
  timestamp: number;
};

export type FavoriteEntry = {
  id: string;
  categoryId: string;
  fromUnitId: string;
  toUnitId: string;
  fromLabel: string;
  toLabel: string;
};

export const getHistory = (): HistoryEntry[] => {
  const raw = storage.getString(KEYS.HISTORY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as HistoryEntry[];
  } catch {
    return [];
  }
};

export const addHistory = (entry: HistoryEntry): void => {
  const history = getHistory();
  const updated = [entry, ...history].slice(0, 100);
  storage.set(KEYS.HISTORY, JSON.stringify(updated));
};

export const removeHistory = (id: string): void => {
  const history = getHistory().filter((h) => h.id !== id);
  storage.set(KEYS.HISTORY, JSON.stringify(history));
};

export const clearHistory = (): void => {
  storage.remove(KEYS.HISTORY);
};

export const getFavorites = (): FavoriteEntry[] => {
  const raw = storage.getString(KEYS.FAVORITES);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as FavoriteEntry[];
  } catch {
    return [];
  }
};

export const addFavorite = (entry: FavoriteEntry): void => {
  const favorites = getFavorites();
  if (favorites.some((f) => f.id === entry.id)) return;
  storage.set(KEYS.FAVORITES, JSON.stringify([entry, ...favorites]));
};

export const removeFavorite = (id: string): void => {
  const favorites = getFavorites().filter((f) => f.id !== id);
  storage.set(KEYS.FAVORITES, JSON.stringify(favorites));
};

export const isFavorite = (
  categoryId: string,
  fromId: string,
  toId: string,
): boolean => {
  const id = `${categoryId}_${fromId}_${toId}`;
  return getFavorites().some((f) => f.id === id);
};

export const getCachedRates = (): Record<string, number> | null => {
  const raw = storage.getString(KEYS.CURRENCY_RATES);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Record<string, number>;
  } catch {
    return null;
  }
};

export const setCachedRates = (rates: Record<string, number>): void => {
  storage.set(KEYS.CURRENCY_RATES, JSON.stringify(rates));
  storage.set(KEYS.CURRENCY_UPDATED, Date.now().toString());
};

export const getCacheTimestamp = (): number | null => {
  const raw = storage.getString(KEYS.CURRENCY_UPDATED);
  if (!raw) return null;
  return parseInt(raw, 10);
};

export const isCacheStale = (): boolean => {
  const ts = getCacheTimestamp();
  if (!ts) return true;
  return Date.now() - ts > 3600000;
};

export const getConversionCount = (): number => {
  return storage.getNumber(KEYS.CONVERSION_COUNT) ?? 0;
};

export const incrementConversionCount = (): number => {
  const count = getConversionCount() + 1;
  storage.set(KEYS.CONVERSION_COUNT, count);
  return count;
};

export const getOnboardingComplete = (): boolean => {
  return storage.getBoolean(KEYS.ONBOARDING_COMPLETE) ?? false;
};

export const setOnboardingComplete = (value: boolean): void => {
  storage.set(KEYS.ONBOARDING_COMPLETE, value);
};

export const getAdHiddenUntil = (): number => {
  return parseInt(storage.getString(KEYS.AD_HIDDEN_UNTIL) ?? "0", 10);
};

export const setAdHiddenUntil = (timestamp: number): void => {
  storage.set(KEYS.AD_HIDDEN_UNTIL, timestamp.toString());
};

export const generateId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
};

export const clearAllData = (): void => {
  storage.remove(KEYS.HISTORY);
  storage.remove(KEYS.FAVORITES);
  storage.remove(KEYS.CURRENCY_RATES);
  storage.remove(KEYS.CURRENCY_UPDATED);
  storage.remove(KEYS.CONVERSION_COUNT);
};
