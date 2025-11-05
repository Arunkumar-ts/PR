// Import Dependencies
import PropTypes from "prop-types";

// Local Imports
import { useDisclosure, useDidUpdate, useIsomorphicEffect } from "@hooks/index";
import { useBreakpointsContext } from "../breakpoint/context";
import { SidebarContext } from "./context";
import type { ReactNode } from "react";

const initialState = {
  isExpanded: true,
  setIsExpanded: () => {},
};

type SidebarProviderProps = {
  children: ReactNode;
};
type BreakpointContextType = {
  xlAndUp: boolean;
  lgAndDown: boolean;
  name: boolean;
};
export function SidebarProvider({ children }: SidebarProviderProps) {

  const { xlAndUp, lgAndDown, name } = useBreakpointsContext() as BreakpointContextType;

  const [isExpanded, {open, close, toggle}] = useDisclosure(
    initialState.isExpanded && xlAndUp,
  );
  
  useDidUpdate(() => {
    lgAndDown && close();
  }, [name]);

  useIsomorphicEffect(() => {
    const documentBody = document?.body;
    if (documentBody) {
      isExpanded
        ? documentBody.classList.add("is-sidebar-open")
        : documentBody.classList.remove("is-sidebar-open");
    }
  }, [isExpanded]);

  if (!children) {
    return;
  }

  return (
    <SidebarContext
      value={{
        isExpanded,
        toggle,
        open,
        close,
      }}
    >
      {children}
    </SidebarContext>
  );
}

SidebarProvider.propTypes = {
  children: PropTypes.node,
};
