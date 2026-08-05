import { router } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";

import {
  AppButton,
  AppIcon,
  Body,
  FeatureCard,
  H1,
  Screen,
} from "@/components/ui";

import { pickImage } from "@/services/image-picker";
import { scanQrFromImage } from "@/services/image-qr-scanner";

import { Spacing } from "@/theme";

export default function HomeScreen() {
  async function handleGalleryScan() {
    try {
      const image = await pickImage();

      if (!image) {
        return;
      }

      const value = await scanQrFromImage(image.uri);

      if (!value) {
        Alert.alert("No QR Code", "No QR code found.");

        return;
      }

      router.push({
        pathname: "/result",
        params: {
          value,
        },
      });
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  }

  return (
    <Screen>
      <View style={styles.container}>
        <View>
          <H1>QR Scanner</H1>

          <Body style={styles.subtitle}>
            Scan QR codes instantly using your camera or gallery.
          </Body>
        </View>

        <FeatureCard>
          <AppButton onPress={() => router.push("/scanner")}>
            Scan QR Code
          </AppButton>

          <AppButton variant="outline" onPress={handleGalleryScan}>
            Scan From Gallery
          </AppButton>
        </FeatureCard>

        <FeatureCard>
          <View style={styles.row}>
            <AppIcon name="shield-check" />

            <Body>Secure</Body>
          </View>

          <View style={styles.row}>
            <AppIcon name="flash" />

            <Body>Fast</Body>
          </View>

          <View style={styles.row}>
            <AppIcon name="wifi-off" />

            <Body>Offline</Body>
          </View>
        </FeatureCard>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    gap: Spacing["2xl"],
    padding: Spacing["2xl"],
  },

  subtitle: {
    marginTop: Spacing.md,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
});
