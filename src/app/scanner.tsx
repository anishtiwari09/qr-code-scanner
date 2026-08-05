import { router } from "expo-router";

import QrScanner from "@/components/scanner/qr-scanner";

export default function ScannerScreen() {
  return (
    <QrScanner
      onScan={(value) => {
        router.push({
          pathname: "/result",
          params: {
            value,
          },
        });
      }}
    />
  );
}
