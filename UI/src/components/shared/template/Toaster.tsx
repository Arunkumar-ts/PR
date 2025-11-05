// Import Dependencies
import { Toaster as SonnerToaster, type ToasterProps } from "sonner";

// Local Imports
import { defaultTheme } from "@configs/theme.config";
import { useThemeContext } from "@contexts/theme/context";

// ----------------------------------------------------------------------
export interface NotificationProps {
  position?: ToasterProps;
  isExpanded?: boolean;
  visibleToasts?: number;
}

export interface toasterprops {
  isDark: boolean;
  notification: NotificationProps;
}
export default function Toaster() {
  const { isDark, notification } = useThemeContext() as toasterprops;
// Convert string to ToasterProps['position'] type
const position = (notification?.position as ToasterProps["position"]) ||
  (defaultTheme?.notification?.position as ToasterProps["position"]) ||
  "top-right";
  return (
    <SonnerToaster
      theme={isDark ? "dark" : "light"}
      offset="16px"
      position={position}
      expand={
        notification?.isExpanded || defaultTheme?.notification?.isExpanded
      }
      visibleToasts={
        notification?.visibleToasts || defaultTheme?.notification?.visibleToasts
      }
      richColors
    />
  );
}
