import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";

import { Colors } from "./colors";

export const PaperLightTheme = {
  ...MD3LightTheme,

  colors: {
    ...MD3LightTheme.colors,

    primary: Colors.primary,
    onPrimary: Colors.white,

    secondary: Colors.gray600,
    onSecondary: Colors.white,

    secondaryContainer: Colors.gray200,
    onSecondaryContainer: Colors.gray900,

    background: Colors.white,
    onBackground: Colors.gray900,

    surface: Colors.white,
    onSurface: Colors.gray900,

    outline: Colors.gray300,
    outlineVariant: Colors.gray200,

    error: Colors.error,
    onError: Colors.white,
  },
};

export const PaperDarkTheme = {
  ...MD3DarkTheme,

  colors: {
    ...MD3DarkTheme.colors,

    primary: Colors.primary,
    onPrimary: Colors.white,

    secondary: Colors.gray500,
    onSecondary: Colors.white,

    secondaryContainer: Colors.gray700,
    onSecondaryContainer: Colors.white,

    background: Colors.gray900,
    onBackground: Colors.white,

    surface: Colors.gray800,
    onSurface: Colors.white,

    outline: Colors.gray600,
    outlineVariant: Colors.gray700,

    error: Colors.error,
    onError: Colors.white,
  },
};
