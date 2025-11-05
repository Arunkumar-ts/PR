// Import Dependencies
import { Outlet, ScrollRestoration } from "react-router";
import { lazy } from "react";

// Local Imports
import { useAuthContext } from "@contexts/auth/context";
import { SplashScreen } from "@components/shared/template/SplashScreen";
import { Progress } from "@components/shared/template/Progress";
import { Loadable } from "@components/shared/Loadable";

const Toaster = Loadable(lazy(() => import("@components/shared/template/Toaster")));
const Tooltip = Loadable(lazy(() => import("@components/shared/template/Tooltip")));

// ----------------------------------------------------------------------

function Root() {
  const { isInitialized } = useAuthContext() as {isInitialized: boolean};

  if (!isInitialized) {
    return <SplashScreen />;
  }

  return (
    <>
      <Progress />
      <ScrollRestoration />
      <Outlet />
      <Tooltip />
      <Toaster />
    </>
  );
}

export default Root;
