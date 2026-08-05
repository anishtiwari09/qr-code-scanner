import { router } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";

import { AppButton, Body, H1, Screen } from "@/components/ui";

import { pickImage } from "@/services/image-picker";
import { scanQrFromImage } from "@/services/image-qr-scanner";

import { Spacing } from "@/theme";

export default function HomeScreen() {
  const handleGalleryScan = async () => {
    try {
      const image = await pickImage();

      if (!image) {
        return;
      }

      const value = await scanQrFromImage(image.uri);

      if (!value) {
        Alert.alert(
          "No QR Code",
          "No QR code was found in the selected image.",
        );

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
  };

  return (
    <Screen>
      <View style={styles.container}>
        <H1>QR Scanner</H1>

        <Body style={styles.subtitle}>
          Scan QR codes instantly using your camera or gallery.
        </Body>

        <View style={styles.buttons}>
          <AppButton onPress={() => router.push("/Scanner")}>
            Scan QR Code
          </AppButton>

          <AppButton variant="outline" onPress={handleGalleryScan}>
            Scan From Gallery
          </AppButton>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: Spacing["2xl"],
  },

  subtitle: {
    marginTop: Spacing.md,
  },

  buttons: {
    marginTop: Spacing["4xl"],
    gap: Spacing.lg,
  },
});
