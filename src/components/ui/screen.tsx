import { PropsWithChildren } from "react";
import {
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

import { useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

import { Spacing } from "@/theme";

type ScreenProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  centered?: boolean;
  scrollable?: boolean;
}>;

export function Screen({
  children,
  style,
  padded = false,
  centered = false,
  scrollable = false,
}: ScreenProps) {
  const theme = useTheme();

  const containerStyle = [
    styles.container,
    {
      backgroundColor: theme.colors.background,
    },
    padded && styles.padded,
    centered && styles.centered,
    style,
  ];

  if (scrollable) {
    return (
      <SafeAreaView
        edges={["top", "bottom"]}
        style={[
          styles.safeArea,
          {
            backgroundColor: theme.colors.background,
          },
        ]}
      >
        <ScrollView
          contentContainerStyle={containerStyle}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={[
        styles.safeArea,
        {
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      <View style={containerStyle}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
  },

  padded: {
    padding: Spacing["2xl"],
  },

  centered: {
    justifyContent: "center",
  },
});
