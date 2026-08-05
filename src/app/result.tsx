import { Stack, useLocalSearchParams } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";

import AppButton from "@/components/ui/app-button";
import AppText from "@/components/ui/app-text";
import Screen from "@/components/ui/Screen";

import { parseQr } from "@/services/qr-parser";

import { copyQrValue, openQr, shareQrValue } from "@/services/qr-actions";

import { Spacing } from "@/theme";

export default function ResultScreen() {
  const { value } = useLocalSearchParams<{
    value: string;
  }>();

  const parsed = parseQr(value);

  const handleOpen = async () => {
    try {
      await openQr(parsed);
    } catch {
      Alert.alert("Unsupported", "Unable to open this QR code.");
    }
  };

  const handleCopy = async () => {
    await copyQrValue(parsed.value);

    Alert.alert("Copied", "Copied to clipboard.");
  };

  const handleShare = async () => {
    await shareQrValue(parsed.value);
  };

  return (
    <Screen>
      <Stack.Screen
        options={{
          title: "QR Result",
          headerShown: true,
        }}
      />

      <View style={styles.container}>
        <AppText variant="headlineMedium">{parsed.title}</AppText>

        <AppText variant="bodyLarge" style={styles.value}>
          {parsed.value}
        </AppText>

        <View style={styles.buttons}>
          <AppButton onPress={handleOpen}>Open</AppButton>

          <AppButton mode="outlined" onPress={handleCopy}>
            Copy
          </AppButton>

          <AppButton mode="outlined" onPress={handleShare}>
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

  buttons: {
    marginTop: Spacing["3xl"],
    gap: Spacing.lg,
  },
});
