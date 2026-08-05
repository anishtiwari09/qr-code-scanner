import { PropsWithChildren } from "react";
import { StyleSheet, ViewStyle } from "react-native";

import { useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = PropsWithChildren<{
  style?: ViewStyle;
}>;

export default function Screen({ children, style }: Props) {
  const theme = useTheme();

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
        },
        style,
      ]}
    >
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
