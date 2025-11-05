// Import Dependencies
import { createBrowserRouter } from "react-router";

// Local Imports
import Root from "@components/shared/layouts/Root";
import RootErrorBoundary from "@pages/errors/RootErrorBoundary";
import { SplashScreen } from "@components/shared/template/SplashScreen";
import { protectedRoutes } from "./protected";
import { publicRoutes } from "./public";

// ----------------------------------------------------------------------

const router = createBrowserRouter([
  {
    id: "root",
    Component: Root,
    hydrateFallbackElement: <SplashScreen />,
    ErrorBoundary: RootErrorBoundary,
    children: [protectedRoutes, publicRoutes],
  },
]);

export default router;
