import { router } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";

import AppButton from "@/components/ui/app-button";
import AppText from "@/components/ui/app-text";
import Screen from "@/components/ui/screen";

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
        <AppText variant="displaySmall">QR Scanner</AppText>

        <View style={styles.buttons}>
          <AppButton onPress={() => router.push("/Scanner")}>
            Scan QR Code
          </AppButton>

          <AppButton mode="outlined" onPress={handleGalleryScan}>
            Upload QR Image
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

  buttons: {
    marginTop: Spacing["3xl"],
    gap: Spacing.lg,
  },
});
