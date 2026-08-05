import { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";

import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
} from "expo-camera";

import * as Haptics from "expo-haptics";

import { Button, Text } from "react-native-paper";

type Props = {
  onScan: (value: string) => void;
};

export default function QrScanner({ onScan }: Props) {
  const [permission, requestPermission] = useCameraPermissions();

  const [isLocked, setIsLocked] = useState(false);

  const handleBarcodeScanned = useCallback(
    async (result: BarcodeScanningResult) => {
      if (isLocked) return;

      setIsLocked(true);

      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      onScan(result.data);

      setTimeout(() => {
        setIsLocked(false);
      }, 2000);
    },
    [isLocked, onScan],
  );

  if (!permission) {
    return null;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text variant="bodyLarge">Camera permission required.</Text>

        <Button mode="contained" onPress={requestPermission}>
          Grant Permission
        </Button>
      </View>
    );
  }

  return (
    <CameraView
      style={StyleSheet.absoluteFill}
      facing="back"
      barcodeScannerSettings={{
        barcodeTypes: ["qr"],
      }}
      onBarcodeScanned={handleBarcodeScanned}
    />
  );
}

const styles = StyleSheet.create({
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    padding: 24,
  },
});
