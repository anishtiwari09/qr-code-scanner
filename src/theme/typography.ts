import { TextStyle } from "react-native";

export const Typography: Record<string, TextStyle> = {
  display: {
    fontSize: 34,
    fontWeight: "700",
    lineHeight: 42,
    letterSpacing: -0.5,
  },

  headline: {
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 34,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    lineHeight: 28,
  },

  body: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24,
  },

  bodySmall: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },

  caption: {
    fontSize: 12,
    fontWeight: "400",
    lineHeight: 18,
  },
};
