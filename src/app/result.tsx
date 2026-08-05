import { useLocalSearchParams } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";

import {
  ActionTile,
  AppCard,
  AppHeader,
  AppIcon,
  Body,
  H2,
  Screen,
} from "@/components/ui";

import {
  canOpenQr,
  copyQrValue,
  getQrIcon,
  openQr,
  parseQr,
  shareQrValue,
} from "@/features/qr";

import { Radius, Spacing } from "@/theme";

export default function ResultScreen() {
  const theme = useTheme();

  const { value } = useLocalSearchParams<{
    value: string;
  }>();

  const parsed = parseQr(value);

  async function handleOpen() {
    try {
      await openQr(parsed);
    } catch {
      Alert.alert("Unsupported", "Unable to open this QR code.");
    }
  }

  async function handleCopy() {
    await copyQrValue(parsed.value);

    Alert.alert("Copied", "Copied to clipboard.");
  }

  async function handleShare() {
    await shareQrValue(parsed.value);
  }

  return (
    <Screen>
      <AppHeader title="QR Result" />

      <View style={styles.container}>
        <AppCard>
          <View style={styles.resultHeader}>
            <View
              style={[
                styles.iconContainer,
                {
                  backgroundColor: theme.colors.primaryContainer,
                },
              ]}
            >
              <AppIcon
                name={getQrIcon(parsed.type)}
                size={34}
                color={theme.colors.onPrimaryContainer}
              />
            </View>

            <View style={styles.resultContent}>
              <H2>{parsed.title}</H2>

              <Body color="secondary" selectable style={styles.value}>
                {parsed.value}
              </Body>
            </View>
          </View>
        </AppCard>

        <View style={styles.actions}>
          {canOpenQr(parsed.type) && (
            <ActionTile icon="open-in-app" title="Open" onPress={handleOpen} />
          )}

          <ActionTile icon="content-copy" title="Copy" onPress={handleCopy} />

          <ActionTile
            icon="share-variant"
            title="Share"
            onPress={handleShare}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing["2xl"],
    gap: Spacing["2xl"],
  },

  resultHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: Radius.full,
    justifyContent: "center",
    alignItems: "center",
  },

  resultContent: {
    flex: 1,
    marginLeft: Spacing.lg,
  },

  value: {
    marginTop: Spacing.sm,
  },

  actions: {
    flexDirection: "row",
    gap: Spacing.md,
  },
});
