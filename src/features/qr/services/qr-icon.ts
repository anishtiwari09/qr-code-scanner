import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

import { QrType } from "../types/qr";

type MaterialIconName = React.ComponentProps<
  typeof MaterialCommunityIcons
>["name"];

export function getQrIcon(type: QrType): MaterialIconName {
  switch (type) {
    case QrType.URL:
      return "web";

    case QrType.EMAIL:
      return "email-outline";

    case QrType.PHONE:
      return "phone-outline";

    case QrType.SMS:
      return "message-outline";

    case QrType.WIFI:
      return "wifi";

    case QrType.GEO:
      return "map-marker-outline";

    case QrType.UPI:
      return "credit-card-outline";

    default:
      return "qrcode-scan";
  }
}
