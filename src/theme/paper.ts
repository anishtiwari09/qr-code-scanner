import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";

import { DarkTheme } from "./dark";
import { LightTheme } from "./light";

export const PaperLightTheme = {
  ...MD3LightTheme,

  colors: {
    ...MD3LightTheme.colors,

    ...LightTheme.colors,
  },
};

export const PaperDarkTheme = {
  ...MD3DarkTheme,

  colors: {
    ...MD3DarkTheme.colors,

    ...DarkTheme.colors,
  },
};
