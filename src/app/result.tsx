import { Stack, useLocalSearchParams } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";

import { AppButton, AppCard, Body, H2, Screen } from "@/components/ui";

import { Spacing } from "@/theme";

import { copyQrValue, openQr, parseQr, shareQrValue } from "@/features/qr";

export default function ResultScreen() {
  const { value } = useLocalSearchParams<{
    value: string;
  }>();

  const parsed = parseQr(value);

  async function handleOpen() {
    try {
      await openQr(parsed);
    } catch {
      Alert.alert("Unsupported", "Unable to open this QR code.");
    }
  }

  async function handleCopy() {
    await copyQrValue(parsed.value);

    Alert.alert("Copied", "Copied to clipboard.");
  }

  async function handleShare() {
    await shareQrValue(parsed.value);
  }

  return (
    <Screen>
      <Stack.Screen
        options={{
          title: "QR Result",
          headerShown: true,
        }}
      />

      <View style={styles.container}>
        <AppCard>
          <H2>{parsed.title}</H2>

          <Body style={styles.value}>{parsed.value}</Body>
        </AppCard>

        <View style={styles.actions}>
          <AppButton onPress={handleOpen}>Open</AppButton>

          <AppButton variant="outline" onPress={handleCopy}>
            Copy
          </AppButton>

          <AppButton variant="ghost" onPress={handleShare}>
            Share
          </AppButton>
        </View>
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

  actions: {
    marginTop: Spacing["2xl"],
    gap: Spacing.lg,
  },
});
