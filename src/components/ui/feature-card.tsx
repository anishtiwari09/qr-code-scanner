import { PropsWithChildren } from "react";
import { StyleSheet } from "react-native";

import { AppCard } from "./app-card";

type Props = PropsWithChildren;

export function FeatureCard({ children }: Props) {
  return <AppCard style={styles.card}>{children}</AppCard>;
}

const styles = StyleSheet.create({
  card: {
    gap: 20,
  },
});
