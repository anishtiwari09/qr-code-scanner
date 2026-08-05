import { router } from "expo-router";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

import { IconButton } from "react-native-paper";

import { H2 } from "./typography";

import { Spacing } from "@/theme";

type AppHeaderProps = {
  title: string;
  showBackButton?: boolean;
  rightAction?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function AppHeader({
  title,
  showBackButton = true,
  rightAction,
  style,
}: AppHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.left}>
        {showBackButton && (
          <IconButton
            icon="arrow-left"
            size={22}
            onPress={() => router.back()}
          />
        )}

        <H2>{title}</H2>
      </View>

      {rightAction}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 64,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
});
