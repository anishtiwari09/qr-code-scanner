import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useTheme } from "react-native-paper";

type MaterialIconName = React.ComponentProps<
  typeof MaterialCommunityIcons
>["name"];

type AppIconProps = {
  name: MaterialIconName;
  size?: number;
  color?: string;
};

export function AppIcon({ name, size = 24, color }: AppIconProps) {
  const theme = useTheme();

  return (
    <MaterialCommunityIcons
      name={name}
      size={size}
      color={color ?? theme.colors.onSurface}
    />
  );
}
