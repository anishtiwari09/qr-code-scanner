import { Alert } from "react-native";

import QrScanner from "@/components/scanner/qr-scanner";

export default function ScannerScreen() {
  return (
    <QrScanner
      onScan={(value) => {
        console.log(value);

        Alert.alert("QR Code", value);
      }}
    />
  );
}
