import { PropsWithChildren } from "react";
import { Pressable, StyleProp, StyleSheet, ViewStyle } from "react-native";

import { useTheme } from "react-native-paper";

import { Radius, Spacing } from "@/theme";

type ActionCardProps = PropsWithChildren<{
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}>;

export function ActionCard({ children, onPress, style }: ActionCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.outlineVariant,
          opacity: pressed ? 0.9 : 1,
          transform: [
            {
              scale: pressed ? 0.98 : 1,
            },
          ],
        },
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 140,

    borderRadius: Radius.xl,

    borderWidth: 1,

    padding: Spacing.xl,

    justifyContent: "center",

    shadowColor: "#000",

    shadowOpacity: 0.08,

    shadowRadius: 14,

    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 4,
  },
});
