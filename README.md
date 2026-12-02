<div align="center">

<img src="assets/images/icon.png" alt="ConvertiX icon" width="96" height="96" />

# ConvertiX

**Convert anything: units, measurements and live currency rates, in one fast, offline-friendly app.**

<p>
  <img alt="Expo SDK 54" src="https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo&logoColor=white" />
  <img alt="React Native 0.81" src="https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react&logoColor=black" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" />
  <img alt="Platforms" src="https://img.shields.io/badge/platform-Android%20%7C%20iOS-3DDC84" />
  <img alt="Languages" src="https://img.shields.io/badge/languages-8-8AB4F8" />
</p>

<img src="presentation/feature-graphic.png" alt="ConvertiX: 15 categories, live currencies, works offline" width="100%" />

</div>

---

## Overview

ConvertiX is a unit and currency converter built with **Expo** and **React Native**. It covers 15 categories and 97 units. It also converts between 160+ currencies, using live exchange rates that are cached so conversions still work offline. The app has a built-in numpad, history, favorites, dark and light themes, and full right-to-left (RTL) support. It is translated into 8 languages.

The app is free with ads (Google AdMob). A RevenueCat subscription removes the ads.

<div align="center">
  <img src="presentation/feature-graphic-2.png" alt="8 languages, full RTL, dark, light and system themes" width="100%" />
</div>

## Features

- **15 conversion categories:** Currency, Length, Weight, Temperature, Area, Volume, Speed, Time, Data, Pressure, Energy, Angle, Frequency, Fuel Economy and Cooking.
- **Live currency rates:** 160+ currencies from [open.er-api.com](https://open.er-api.com). Rates are cached on the device and refreshed when they are more than an hour old.
- **Offline mode:** unit conversions never need a network. Currency conversion falls back to the last cached rates.
- **Instant results:** a custom numpad, a one-tap swap button and a formula line under each result (for example `1 mi = 1.609344 km`).
- **History and favorites:** the last 100 conversions are saved and grouped by Today, Yesterday and Earlier. Pin the unit pairs you use most.
- **Search:** filter categories from the home screen, and search inside the unit and currency pickers.
- **Themes:** Dark, Light and System, switched with one tap.
- **8 languages with full RTL:** English, Español, اردو, سنڌي, हिन्दी, العربية, 中文 and বাংলা.
- **Haptic feedback** on swaps, favorites, theme changes and other key actions.
- **Monetization:** AdMob banner and interstitial ads, plus an ad-free subscription (monthly or yearly) through RevenueCat.
- **Fast local storage:** history, favorites and cached rates are stored with MMKV.

## Screenshots

<table>
  <tr>
    <td align="center"><img src="presentation/screenshots/home.png" width="220" alt="Home screen" /><br /><sub><b>Home</b></sub></td>
    <td align="center"><img src="presentation/screenshots/converter.png" width="220" alt="Unit converter" /><br /><sub><b>Unit Converter</b></sub></td>
    <td align="center"><img src="presentation/screenshots/currency.png" width="220" alt="Currency converter" /><br /><sub><b>Currency</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="presentation/screenshots/favorites.png" width="220" alt="Favorites" /><br /><sub><b>Favorites</b></sub></td>
    <td align="center"><img src="presentation/screenshots/history.png" width="220" alt="History" /><br /><sub><b>History</b></sub></td>
    <td align="center"><img src="presentation/screenshots/settings.png" width="220" alt="Settings" /><br /><sub><b>Settings</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="presentation/screenshots/dark.png" width="220" alt="Dark theme" /><br /><sub><b>Dark Theme</b></sub></td>
    <td align="center"><img src="presentation/screenshots/light.png" width="220" alt="Light theme" /><br /><sub><b>Light Theme</b></sub></td>
    <td align="center"><img src="presentation/screenshots/rtl.png" width="220" alt="RTL layout in Urdu" /><br /><sub><b>RTL (Urdu)</b></sub></td>
  </tr>
</table>

<details>
<summary><b>Showcase slides</b></summary>
<br />

| | |
|:-:|:-:|
| <img src="presentation/showcase/01-categories.png" alt="Categories" /> | <img src="presentation/showcase/02-converter.png" alt="Converter" /> |
| <img src="presentation/showcase/03-currency.png" alt="Currency" /> | <img src="presentation/showcase/04-rtl.png" alt="RTL" /> |
| <img src="presentation/showcase/05-dark-light.png" alt="Dark and light" /> | <img src="presentation/showcase/06-history.png" alt="History" /> |

</details>

## Tech Stack

| Area | Library |
| --- | --- |
| Framework | [Expo SDK 54](https://expo.dev), React Native 0.81 (New Architecture), React 19 |
| Language | TypeScript |
| Navigation | [Expo Router](https://docs.expo.dev/router/introduction/) (file-based, typed routes) |
| Animation and gestures | React Native Reanimated 4, Gesture Handler, `@gorhom/bottom-sheet` |
| Storage | [react-native-mmkv](https://github.com/mrousavy/react-native-mmkv) |
| Localization | i18next, react-i18next, expo-localization |
| Ads | [react-native-google-mobile-ads](https://github.com/invertase/react-native-google-mobile-ads) |
| In-app purchases | [RevenueCat](https://www.revenuecat.com) (`react-native-purchases`) |
| Exchange rates | [open.er-api.com](https://www.exchangerate-api.com/docs/free) (free, no key required) |

## Getting Started

### Prerequisites

- Node.js 18 or newer
- Android Studio (for Android) and/or Xcode 15 or newer on macOS (for iOS)
- [EAS CLI](https://docs.expo.dev/build/setup/) for production builds: `npm i -g eas-cli`

> [!NOTE]
> ConvertiX uses native modules (MMKV, AdMob and RevenueCat), so it **does not run in Expo Go**. Use a development build, as shown below.

### Install and run

```bash
# 1. Clone the repository
git clone <your-repo-url> convertix
cd convertix

# 2. Install dependencies
npm install

# 3. Build and run on a device or emulator
npm run android   # expo run:android
npm run ios       # expo run:ios (macOS only)
```

The `ios/` and `android/` folders are not committed. `expo run:*` creates them automatically through [prebuild](https://docs.expo.dev/workflow/prebuild/).

## Configuration

All app settings are in [`constants/config.ts`](constants/config.ts) and [`constants/admob.ts`](constants/admob.ts).

| What | Where | Notes |
| --- | --- | --- |
| App name, support email, website | `APP_CONFIG` in `constants/config.ts` | |
| RevenueCat API keys and entitlement | `REVENUECAT_CONFIG` in `constants/config.ts` | Use the public, app-specific keys from your RevenueCat dashboard. The entitlement ID is `ad_free`. |
| Subscription product IDs | `REVENUECAT_CONFIG` | These must match the products in Google Play, the App Store and RevenueCat. |
| AdMob app IDs | `app.json`, under the `react-native-google-mobile-ads` plugin | |
| AdMob ad unit IDs | `ADMOB_IDS` in `constants/admob.ts` | In development mode (`__DEV__`), Google's test ad IDs are used. |
| Interstitial frequency | `INTERSTITIAL_FREQUENCY` in `constants/admob.ts` | An interstitial can show once every N currency conversions. |
| Languages | `LANGUAGES` in `constants/config.ts` and `locales/*.json` | |

> [!IMPORTANT]
> If you fork this project, replace the AdMob and RevenueCat IDs with your own before you publish a build.

## Project Structure

```
convertix/
├── app/                  # Expo Router screens
│   ├── _layout.tsx       # Root layout and providers
│   ├── index.tsx         # Home: category grid and search
│   ├── converter.tsx     # Unit converter
│   ├── currency.tsx      # Live currency converter
│   ├── favorites.tsx     # Saved conversion pairs
│   ├── history.tsx       # Conversion history
│   ├── onboarding.tsx    # First-launch welcome
│   ├── paywall.tsx       # Ad-free subscription paywall
│   └── settings.tsx      # Theme, language, about and data
├── components/           # Reusable UI (NumPad, UnitPicker, CurrencyPicker, AdBanner…)
├── constants/            # App config, AdMob IDs, colors and theme tokens
├── context/              # ThemeContext and PurchaseContext (RevenueCat)
├── data/                 # units.ts (categories and factors), currencies.ts
├── hooks/                # useConverter, useCurrency, useHistory, useFavorites…
├── i18n/                 # i18next setup
├── locales/              # en, es, ur, sd, hi, ar, zh and bn translations
├── utils/                # Conversion math, number formatting, MMKV storage
├── assets/               # App icon and splash images
└── presentation/         # Feature graphics, showcase slides and screenshots
```

## Customization

### Add a unit or category

All conversion data is in [`data/units.ts`](data/units.ts). Each unit has a `toBase` factor that converts it to its category's base unit:

```ts
{
  id: "length",
  name: "Length",
  icon: "length",
  color: "#3498DB",
  units: [
    { id: "meter", name: "Meter", symbol: "m", toBase: 1 },
    { id: "foot",  name: "Foot",  symbol: "ft", toBase: 0.3048 },
  ],
}
```

Then add the matching `categories.<id>` and `units.<id>` keys to **every** file in `locales/`.

### Add a language

1. Copy `locales/en.json` to `locales/<code>.json` and translate the values.
2. Register the file in [`i18n/index.ts`](i18n/index.ts).
3. Add `{ code, name }` to `LANGUAGES` in `constants/config.ts`.

## Building for Release

```bash
eas build --platform android   # .aab for Google Play
eas build --platform ios       # .ipa for the App Store
```

See the [EAS Build docs](https://docs.expo.dev/build/introduction/) for signing and store submission.

## Author

**Anwer Solangi**

- Website: [anwersolangi.com](https://anwersolangi.com)
- App page: [apps.anwersolangi.com/convertix](https://apps.anwersolangi.com/convertix)

---

<div align="center">
  <sub>Built with Expo and React Native.</sub>
</div>
