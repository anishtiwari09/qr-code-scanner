import { PropsWithChildren } from "react";
import { StyleSheet } from "react-native";

import { Button, ButtonProps, useTheme } from "react-native-paper";

type Variant = "primary" | "secondary" | "outline" | "ghost";

type AppButtonProps = PropsWithChildren<{
  variant?: Variant;
  fullWidth?: boolean;
}> &
  Omit<ButtonProps, "mode">;

export function AppButton({
  children,
  variant = "primary",
  fullWidth = true,
  contentStyle,
  style,
  buttonColor,
  textColor,
  ...props
}: AppButtonProps) {
  const theme = useTheme();

  const mode =
    variant === "outline"
      ? "outlined"
      : variant === "ghost"
        ? "text"
        : "contained";

  const resolvedButtonColor =
    buttonColor ??
    (() => {
      switch (variant) {
        case "secondary":
          return theme.colors.secondaryContainer;

        case "primary":
          return theme.colors.primary;

        default:
          return undefined;
      }
    })();

  const resolvedTextColor =
    textColor ??
    (() => {
      switch (variant) {
        case "primary":
          return theme.colors.onPrimary;

        case "secondary":
          return theme.colors.onSecondaryContainer;

        case "outline":
          return theme.colors.primary;

        case "ghost":
          return theme.colors.primary;

        default:
          return theme.colors.onPrimary;
      }
    })();

  return (
    <Button
      {...props}
      mode={mode}
      buttonColor={resolvedButtonColor}
      textColor={resolvedTextColor}
      style={[fullWidth && styles.fullWidth, style]}
      contentStyle={[styles.content, contentStyle]}
    >
      {children}
    </Button>
  );
}

const styles = StyleSheet.create({
  fullWidth: {
    width: "100%",
  },

  content: {
    height: 54,
  },
});
