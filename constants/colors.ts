import { Platform } from "react-native";

export type ThemeMode = "dark" | "light" | "system";

const tintColorLight = "#4338CA";
const tintColorDark = "#6366F1";

export const Colors = {
  light: {
    text: "#18181B",
    textSecondary: "rgba(24,24,27,0.6)",
    textTertiary: "rgba(24,24,27,0.35)",
    background: "#FAFAFA",
    surface: "#FFFFFF",
    surfaceLight: "#F4F4F5",
    tint: tintColorLight,
    accent: "#4338CA",
    accentEnd: "#3730A3",
    icon: "#687076",
    border: "rgba(0,0,0,0.08)",
    borderFocus: "rgba(67,56,202,0.3)",
    card: "#FFFFFF",
    notification: "#4338CA",
    success: "#2E8B57", // Softer green
    error: "#CD5C5C",   // Softer red
    warning: "#D97706", // Amber
    overlay: "rgba(0,0,0,0.4)",
    glass: "rgba(255,255,255,0.8)",
    glassBorder: "rgba(0,0,0,0.06)",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
    white: "#fff",
  },
  dark: {
    text: "#FAFAFA",
    textSecondary: "rgba(250,250,250,0.6)",
    textTertiary: "rgba(250,250,250,0.35)",
    background: "#09090B",
    surface: "#18181B",
    surfaceLight: "#27272A",
    tint: tintColorDark,
    accent: "#6366F1",
    accentEnd: "#4F46E5",
    icon: "#9BA1A6",
    border: "rgba(250,250,250,0.08)",
    borderFocus: "rgba(99,102,241,0.4)",
    card: "#18181B",
    notification: "#6366F1",
    success: "#4E9F6E",
    error: "#D96C6C",
    warning: "#E1A140",
    overlay: "rgba(0,0,0,0.6)",
    glass: "rgba(24,24,27,0.7)",
    glassBorder: "rgba(250,250,250,0.08)",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    white: "#fff",
  },
};

export type ThemeColors = typeof Colors.dark;

export const CATEGORY_COLORS: Record<string, string> = {
  currency: "#E1A140",
  length: "#5C8EAD",
  weight: "#5B9B7A",
  temperature: "#D96C6C",
  area: "#9079B6",
  volume: "#4C9C9F",
  speed: "#D9875A",
  time: "#C4748C",
  data: "#6A7CB0",
  pressure: "#589791",
  energy: "#C99B4A",
  angle: "#8CA650",
  frequency: "#8568A6",
  fuel: "#8C7D75",
  cooking: "#C46573",
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const FONT = {
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,
};

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 32,
  result: 48,
} as const;

export const SHADOW = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  button: {
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
} as const;

export const APP_NAME = "ConvertiX";

export const ANIMATION = {
  staggerDelay: 50,
  springConfig: { damping: 15, stiffness: 150, mass: 1 },
  timingDuration: 300,
} as const;
