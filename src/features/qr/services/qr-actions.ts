import * as Clipboard from "expo-clipboard";
import * as Linking from "expo-linking";

import { Share } from "react-native";

import { ParsedQr, QrType } from "../types/qr";

export async function copyQrValue(value: string) {
  await Clipboard.setStringAsync(value);
}

export async function shareQrValue(value: string) {
  await Share.share({
    message: value,
  });
}

export async function openQr(parsed: ParsedQr) {
  switch (parsed.type) {
    case QrType.URL:
    case QrType.UPI:
    case QrType.EMAIL:
    case QrType.PHONE:
    case QrType.SMS:
    case QrType.GEO:
      await Linking.openURL(parsed.value);
      break;

    default:
      break;
  }
}

export function canOpenQr(type: QrType): boolean {
  switch (type) {
    case QrType.URL:
    case QrType.UPI:
    case QrType.EMAIL:
    case QrType.PHONE:
    case QrType.SMS:
    case QrType.GEO:
      return true;

    default:
      return false;
  }
}
