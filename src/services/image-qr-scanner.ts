import { Camera } from "expo-camera";

export async function scanQrFromImage(
  imageUri: string,
): Promise<string | null> {
  const results = await Camera.scanFromURLAsync(imageUri, ["qr"]);

  if (!results.length) {
    return null;
  }

  return results[0].data;
}
