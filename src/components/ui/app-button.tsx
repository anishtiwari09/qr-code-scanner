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
    (variant === "secondary"
      ? theme.colors.secondaryContainer
      : theme.colors.primary);

  const resolvedTextColor =
    textColor ??
    (variant === "secondary" ? theme.colors.onSecondaryContainer : undefined);

  return (
    <Button
      {...props}
      mode={mode}
      buttonColor={mode === "contained" ? resolvedButtonColor : undefined}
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
    height: 52,
  },
});
