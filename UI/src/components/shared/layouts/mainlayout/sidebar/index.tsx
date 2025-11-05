// Import Dependencies
import { useMemo, useState } from "react";
import { useLocation } from "react-router";
import { useBreakpointsContext } from "@contexts/breakpoint/context";
import { useSidebarContext } from "@contexts/sidebar/context";
import { navigation } from "@components/shared/navigation";
import { useDidUpdate } from "@hooks/index";
import { isRouteActive } from "@utils/isRouteActive";
import { MainPanel } from "./main-panel";
import { PrimePanel } from "./prime-panel";

// ----------------------------------------------------------------------

export function Sidebar() {
  const { pathname } = useLocation();
  const { name, lgAndDown } = useBreakpointsContext() as { name: string; lgAndDown: boolean };
  const { isExpanded, close } = useSidebarContext() as {
  isExpanded: boolean;
  close: () => void;
};

  const initialSegment = useMemo(
    () => navigation.find((item) => isRouteActive(item.path, pathname)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const [activeSegmentPath, setActiveSegmentPath] = useState(
    initialSegment?.path,
  );

  const currentSegment = useMemo(() => {
    return navigation.find((item) => item.path === activeSegmentPath);
  }, [activeSegmentPath]);

  useDidUpdate(() => {
    const activePath = navigation.find((item) =>
      isRouteActive(item.path, pathname),
    )?.path;

    if (!isRouteActive(activeSegmentPath, pathname)) {
      setActiveSegmentPath(activePath);
    }
  }, [pathname]);

  useDidUpdate(() => {
    if (lgAndDown && isExpanded) close();
  }, [name]);

  return (
    <>
      <MainPanel
        nav={navigation}
        activeSegment={activeSegmentPath ?? ""}
        setActiveSegment={setActiveSegmentPath}
      />
      <PrimePanel
        close={close}
        currentSegment={currentSegment}
        pathname={pathname}
      />
    </>
  );
}
