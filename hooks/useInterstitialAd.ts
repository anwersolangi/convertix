import { getInterstitialAdId } from "@/constants/admob";
import { useCallback, useEffect, useRef } from "react";
import { AdEventType, InterstitialAd } from "react-native-google-mobile-ads";

export const useInterstitialAd = () => {
  const adRef = useRef<InterstitialAd | null>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    const ad = InterstitialAd.createForAdRequest(getInterstitialAdId());
    adRef.current = ad;

    const unsubLoaded = ad.addAdEventListener(AdEventType.LOADED, () => {
      loadedRef.current = true;
    });

    const unsubClosed = ad.addAdEventListener(AdEventType.CLOSED, () => {
      loadedRef.current = false;
      ad.load();
    });

    ad.load();

    return () => {
      unsubLoaded();
      unsubClosed();
    };
  }, []);

  const show = useCallback((): boolean => {
    if (loadedRef.current && adRef.current) {
      adRef.current.show();
      loadedRef.current = false;
      return true;
    }
    return false;
  }, []);

  return { show, isLoaded: () => loadedRef.current };
};
