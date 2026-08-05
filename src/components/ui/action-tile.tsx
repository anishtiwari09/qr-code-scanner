import { PropsWithChildren } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { useTheme } from "react-native-paper";

import { AppIcon } from "./app-icon";
import { BodySmall } from "./typography";

import { Radius, Spacing } from "@/theme";

type ActionTileProps = PropsWithChildren<{
  icon: React.ComponentProps<typeof AppIcon>["name"];
  title: string;
  onPress: () => void;
}>;

export function ActionTile({ icon, title, onPress }: ActionTileProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.outlineVariant,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.icon}>
        <AppIcon name={icon} size={26} color={theme.colors.primary} />
      </View>

      <BodySmall>{title}</BodySmall>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 96,

    borderRadius: Radius.lg,

    borderWidth: 1,

    justifyContent: "center",
    alignItems: "center",

    gap: Spacing.md,
  },

  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
});
