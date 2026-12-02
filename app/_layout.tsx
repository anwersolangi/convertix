import { PurchaseProvider } from "@/context/PurchaseContext";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import "@/i18n";
import { getOnboardingComplete } from "@/utils/storage";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { ThemeProvider as NavigationThemeProvider } from "@react-navigation/native";
import {
  Stack,
  useRootNavigationState,
  useRouter,
  useSegments,
} from "expo-router";
import { useEffect, useState } from "react";
import { StatusBar } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

const ThemedStack = () => {
  const { colors, isDark, navigationTheme } = useTheme();
  const router = useRouter();
  const segments = useSegments();
  const navigationState = useRootNavigationState();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || !navigationState?.key) return;

    const isComplete = getOnboardingComplete();
    const inOnboarding = segments[0] === "onboarding";

    if (!isComplete && !inOnboarding) {
      router.replace("/onboarding");
    } else if (isComplete && inOnboarding) {
      router.replace("/");
    }
  }, [isMounted, segments, navigationState?.key]);

  const statusBarStyle = isDark
    ? ("light-content" as const)
    : ("dark-content" as const);

  return (
    <BottomSheetModalProvider>
      <NavigationThemeProvider value={navigationTheme}>
        <StatusBar
          barStyle={statusBarStyle}
          backgroundColor={colors.background}
        />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: colors.background },
            navigationBarColor: colors.background,
          }}
        />
      </NavigationThemeProvider>
    </BottomSheetModalProvider>
  );
};

const RootLayout = () => {
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <ThemeProvider>
          <PurchaseProvider>
            <ThemedStack />
          </PurchaseProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default RootLayout;
