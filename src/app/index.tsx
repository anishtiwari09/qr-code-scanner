import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

import AppButton from "@/components/ui/AppButton";
import AppText from "@/components/ui/AppText";
import Screen from "@/components/ui/Screen";

import { Spacing } from "@/theme";

export default function HomeScreen() {
  return (
    <Screen>
      <View style={styles.container}>
        <AppText variant="displaySmall">QR Scanner</AppText>

        <View style={styles.buttons}>
          <AppButton onPress={() => router.push("/scanner")}>
            Scan QR Code
          </AppButton>

          <AppButton mode="outlined">Upload QR Image</AppButton>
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
