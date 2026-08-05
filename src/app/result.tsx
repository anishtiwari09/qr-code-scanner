import AppText from "@/components/ui/app-text";
import Screen from "@/components/ui/Screen";
import { parseQr } from "@/services/qr-parser";
import { Spacing } from "@/theme";
import { Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function ResultScreen() {
  const { value } = useLocalSearchParams<{
    value: string;
  }>();

  const result = parseQr(value);

  return (
    <Screen>
      <Stack.Screen
        options={{
          title: "QR Result",
          headerShown: true,
        }}
      />

      <View style={styles.container}>
        <AppText variant="headlineMedium">{result.title}</AppText>

        <AppText variant="bodyLarge" style={styles.value}>
          {result.value}
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing["2xl"],
  },

  value: {
    marginTop: Spacing.lg,
  },
});
