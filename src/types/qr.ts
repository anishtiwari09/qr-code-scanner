export enum QrType {
  URL = "url",
  EMAIL = "email",
  PHONE = "phone",
  SMS = "sms",
  WIFI = "wifi",
  UPI = "upi",
  GEO = "geo",
  TEXT = "text",
}

export interface ParsedQr {
  type: QrType;
  title: string;
  value: string;
}
