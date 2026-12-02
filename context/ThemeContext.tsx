import { Colors, ThemeColors, ThemeMode } from "@/constants/colors";
import { DarkTheme, DefaultTheme, Theme } from "@react-navigation/native";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useColorScheme } from "react-native";
import { createMMKV } from "react-native-mmkv";

const storage = createMMKV({ id: "convertix-theme" });
const THEME_KEY = "theme_mode";

type ThemeContextValue = {
  colors: ThemeColors;
  mode: ThemeMode;
  isDark: boolean;
  navigationTheme: Theme;
  setMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const getSavedMode = (): ThemeMode => {
  const raw = storage.getString(THEME_KEY);
  if (raw === "dark" || raw === "light" || raw === "system") return raw;
  return "dark";
};

type ThemeProviderProps = {
  children: ReactNode;
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>(getSavedMode);

  const setMode = useCallback((newMode: ThemeMode) => {
    storage.set(THEME_KEY, newMode);
    setModeState(newMode);
  }, []);

  const isDark = useMemo(() => {
    if (mode === "system") return systemScheme === "dark";
    return mode === "dark";
  }, [mode, systemScheme]);

  const colors = useMemo(() => (isDark ? Colors.dark : Colors.light), [isDark]);

  const navigationTheme: Theme = useMemo(
    () => ({
      dark: isDark,
      colors: {
        primary: colors.accent,
        background: colors.background,
        card: colors.card,
        text: colors.text,
        border: colors.border,
        notification: colors.notification,
      },
      fonts: isDark ? DarkTheme.fonts : DefaultTheme.fonts,
    }),
    [isDark, colors],
  );

  const value = useMemo<ThemeContextValue>(
    () => ({ colors, mode, isDark, navigationTheme, setMode }),
    [colors, mode, isDark, navigationTheme, setMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
