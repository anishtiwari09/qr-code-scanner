import { router } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";

import {
  ActionCard,
  AppIcon,
  Body,
  BodySmall,
  H1,
  Screen,
  Title,
} from "@/components/ui";

import { pickImage } from "@/services/image-picker";
import { scanQrFromImage } from "@/services/image-qr-scanner";

import { Radius, Spacing } from "@/theme";

export default function HomeScreen() {
  async function handleGalleryScan() {
    try {
      const image = await pickImage();

      if (!image) {
        return;
      }

      const value = await scanQrFromImage(image.uri);

      if (!value) {
        Alert.alert("No QR Code", "No QR code found in the selected image.");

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
    <Screen padded centered>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.logo}>
            <AppIcon name="qrcode-scan" size={34} />
          </View>

          <H1>QR Scanner</H1>

          <Body color="secondary" style={styles.subtitle}>
            Scan any QR code instantly using your camera or gallery.
          </Body>
        </View>

        <View style={styles.actions}>
          <ActionCard onPress={() => router.push("/scanner")}>
            <AppIcon name="camera-outline" size={34} />

            <Title style={styles.actionTitle}>Scan QR Code</Title>

            <Body color="secondary">Open the camera and scan any QR code.</Body>
          </ActionCard>

          <ActionCard onPress={handleGalleryScan}>
            <AppIcon name="image-outline" size={34} />

            <Title style={styles.actionTitle}>Scan from Gallery</Title>

            <Body color="secondary">
              Choose an existing image and detect the QR code automatically.
            </Body>
          </ActionCard>
        </View>

        <View style={styles.features}>
          <View style={styles.feature}>
            <AppIcon name="flash" size={20} />

            <BodySmall>Fast</BodySmall>
          </View>

          <View style={styles.feature}>
            <AppIcon name="shield-check" size={20} />

            <BodySmall>Secure</BodySmall>
          </View>

          <View style={styles.feature}>
            <AppIcon name="wifi-off" size={20} />

            <BodySmall>Offline</BodySmall>
          </View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing["3xl"],
  },

  hero: {
    alignItems: "center",
  },

  logo: {
    width: 72,
    height: 72,
    borderRadius: Radius.full,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },

  subtitle: {
    marginTop: Spacing.md,
    textAlign: "center",
    maxWidth: 300,
  },

  actions: {
    gap: Spacing.lg,
  },

  actionTitle: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xs,
  },

  features: {
    flexDirection: "row",
    justifyContent: "space-around",
  },

  feature: {
    alignItems: "center",
    gap: Spacing.sm,
  },
});
