import { PropsWithChildren } from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextProps,
  TextStyle,
} from "react-native";

import { useTheme } from "react-native-paper";

import { Typography } from "@/theme";

type TextColor = "default" | "primary" | "secondary" | "error" | "success";

type AppTextProps = PropsWithChildren<
  TextProps & {
    color?: TextColor;
    style?: StyleProp<TextStyle>;
  }
>;

type BaseTextProps = AppTextProps & {
  variant: TextStyle;
};

function BaseText({
  children,
  variant,
  color = "default",
  style,
  ...props
}: BaseTextProps) {
  const theme = useTheme();

  const resolvedColor = (() => {
    switch (color) {
      case "primary":
        return theme.colors.primary;

      case "secondary":
        return theme.colors.onSurfaceVariant;

      case "error":
        return theme.colors.error;

      case "success":
        return "#16A34A";

      default:
        return theme.colors.onSurface;
    }
  })();

  return (
    <Text
      {...props}
      style={[
        styles.base,
        variant,
        {
          color: resolvedColor,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function H1(props: AppTextProps) {
  return <BaseText {...props} variant={Typography.display} />;
}

export function H2(props: AppTextProps) {
  return <BaseText {...props} variant={Typography.headline} />;
}

export function Title(props: AppTextProps) {
  return <BaseText {...props} variant={Typography.title} />;
}

export function Body(props: AppTextProps) {
  return <BaseText {...props} variant={Typography.body} />;
}

export function BodySmall(props: AppTextProps) {
  return <BaseText {...props} variant={Typography.bodySmall} />;
}

export function Caption(props: AppTextProps) {
  return <BaseText {...props} variant={Typography.caption} />;
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});
