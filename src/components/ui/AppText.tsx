import { Text, TextProps, useTheme } from "react-native-paper";

export default function AppText(props: TextProps<string>) {
  const theme = useTheme();

  return (
    <Text
      {...props}
      style={[
        {
          color: theme.colors.onBackground,
        },
        props.style,
      ]}
    />
  );
}
