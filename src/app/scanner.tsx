import { StyleSheet, View } from "react-native";

import QrScanner from "@/components/scanner/qr-scanner";
import { AppHeader, Screen } from "@/components/ui";

import { router } from "expo-router";

export default function ScannerScreen() {
  return (
    <Screen>
      <AppHeader title="Scan QR Code" />

      <View style={styles.container}>
        <QrScanner
          onScan={(value) => {
            router.push({
              pathname: "/result",
              params: { value },
            });
          }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
