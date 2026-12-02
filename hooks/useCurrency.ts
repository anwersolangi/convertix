import { INTERSTITIAL_FREQUENCY } from "@/constants/admob";
import { convertCurrency, getCurrencyFormula } from "@/utils/convert";
import { formatResult } from "@/utils/format";
import {
  getCachedRates,
  getCacheTimestamp,
  getConversionCount,
  incrementConversionCount,
  isCacheStale,
  setCachedRates,
} from "@/utils/storage";
import { useCallback, useEffect, useRef, useState } from "react";

const API_URL = "https://open.er-api.com/v6/latest/USD";

type UseCurrencyReturn = {
  rates: Record<string, number>;
  lastUpdated: Date | null;
  isLoading: boolean;
  isOffline: boolean;
  convert: (amount: number, from: string, to: string) => number;
  formatConversion: (amount: number, from: string, to: string) => string;
  getFormula: (from: string, to: string) => string;
  refresh: () => Promise<void>;
  shouldShowInterstitial: () => boolean;
  trackConversion: () => void;
};

export const useCurrency = (): UseCurrencyReturn => {
  const [rates, setRates] = useState<Record<string, number>>(
    getCachedRates() ?? {},
  );
  const [lastUpdated, setLastUpdated] = useState<Date | null>(() => {
    const ts = getCacheTimestamp();
    return ts ? new Date(ts) : null;
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const fetchedRef = useRef(false);

  const fetchRates = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      if (data.rates) {
        setRates(data.rates);
        setCachedRates(data.rates);
        setLastUpdated(new Date());
        setIsOffline(false);
      }
    } catch {
      const cached = getCachedRates();
      if (cached) {
        setRates(cached);
        setIsOffline(true);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    if (isCacheStale()) {
      fetchRates();
    }
  }, [fetchRates]);

  const convertAmount = useCallback(
    (amount: number, from: string, to: string) =>
      convertCurrency(amount, from, to, rates),
    [rates],
  );

  const formatConversion = useCallback(
    (amount: number, from: string, to: string) =>
      formatResult(convertAmount(amount, from, to)),
    [convertAmount],
  );

  const getFormula = useCallback(
    (from: string, to: string) => getCurrencyFormula(from, to, rates),
    [rates],
  );

  const shouldShowInterstitial = useCallback(() => {
    const count = getConversionCount();
    return count > 0 && count % INTERSTITIAL_FREQUENCY === 0;
  }, []);

  const trackConversion = useCallback(() => {
    incrementConversionCount();
  }, []);

  return {
    rates,
    lastUpdated,
    isLoading,
    isOffline,
    convert: convertAmount,
    formatConversion,
    getFormula,
    refresh: fetchRates,
    shouldShowInterstitial,
    trackConversion,
  };
};
