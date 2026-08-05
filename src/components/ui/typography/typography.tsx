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

type AppTextProps = PropsWithChildren<
  TextProps & {
    style?: StyleProp<TextStyle>;
  }
>;

type VariantProps = AppTextProps & {
  variant: TextStyle;
};

function BaseText({ children, style, variant, ...props }: VariantProps) {
  const theme = useTheme();

  return (
    <Text
      {...props}
      style={[
        styles.base,
        {
          color: theme.colors.onBackground,
        },
        variant,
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
