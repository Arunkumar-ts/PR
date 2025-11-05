import { RouterProvider } from "react-router";

// Local Imports
import { AuthProvider } from "@contexts/auth/Provider";
import { BreakpointProvider } from "@contexts/breakpoint/Provider";
import { LocaleProvider } from "@contexts/locale/Provider";
import { SidebarProvider } from "@contexts/sidebar/Provider";
import { ThemeProvider } from "@contexts/theme/Provider";
import router from "@constants/router/router";

function App() {
  return (
    <>
     <AuthProvider>
      <ThemeProvider>
        <LocaleProvider>
          <BreakpointProvider>
            <SidebarProvider>
              <RouterProvider router={router} />
            </SidebarProvider>
          </BreakpointProvider>
        </LocaleProvider>
      </ThemeProvider>
      </AuthProvider>
    </>
  )
}

export default App
