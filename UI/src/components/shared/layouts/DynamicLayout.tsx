import { lazy, useMemo } from "react";
import { useThemeContext } from "@contexts/theme/context";
import { Loadable } from "@components/shared/Loadable";
import { SplashScreen } from "@components/shared/template/SplashScreen";

// ----------------------------------------------------------------------

const themeLayouts = {
  "main-layout": lazy(() => import("./mainlayout")),
};

export function DynamicLayout() {
  const { themeLayout } = useThemeContext() as {themeLayout:string };

  const CurrentLayout = useMemo(
    () => Loadable(themeLayouts["main-layout"], SplashScreen),
    [themeLayout],
  );

  return <CurrentLayout />;
}
