import { ParsedQr, QrType } from "../types/qr";

export function parseQr(value: string): ParsedQr {
  const text = value.trim();

  if (/^https?:\/\//i.test(text)) {
    return {
      type: QrType.URL,
      title: "Website",
      value: text,
    };
  }

  if (/^upi:\/\//i.test(text)) {
    return {
      type: QrType.UPI,
      title: "UPI Payment",
      value: text,
    };
  }

  if (/^mailto:/i.test(text)) {
    return {
      type: QrType.EMAIL,
      title: "Email",
      value: text,
    };
  }

  if (/^tel:/i.test(text)) {
    return {
      type: QrType.PHONE,
      title: "Phone",
      value: text,
    };
  }

  if (/^sms:/i.test(text)) {
    return {
      type: QrType.SMS,
      title: "SMS",
      value: text,
    };
  }

  if (/^geo:/i.test(text)) {
    return {
      type: QrType.GEO,
      title: "Location",
      value: text,
    };
  }

  if (/^WIFI:/i.test(text)) {
    return {
      type: QrType.WIFI,
      title: "WiFi",
      value: text,
    };
  }

  return {
    type: QrType.TEXT,
    title: "Text",
    value: text,
  };
}
