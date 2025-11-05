// Import Dependencies
import PropTypes from "prop-types";
import { useMemo, useState } from "react";
import SimpleBar from 'simplebar-react'

// Local Imports
import { isRouteActive } from "@utils/isRouteActive";
import {
  useDataScrollOverflow,
  useDidUpdate,
  useIsomorphicEffect,
} from "@hooks/index";
import { CollapsibleItem } from "./collapsibleItem";
import { Accordion } from "@components/ui/accordion";
import { MenuItem } from "./MenuItem";
import { Divider } from "./Divider";
import {
  NAV_TYPE_COLLAPSE,
  NAV_TYPE_DIVIDER,
  NAV_TYPE_ITEM,
} from "@constants/app.constant";

// ----------------------------------------------------------------------

interface MenuItemType {
  type: string;
  path?: string;
  id?: string | number;
  // Add other properties as needed
}

interface MenuProps {
  nav: MenuItemType[];
  pathname: string;
}

export function Menu({ nav, pathname }: MenuProps) {
  const initialActivePath = useMemo(() => {
    return nav.find((item) => isRouteActive(item.path, pathname))?.path;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { ref, recalculate } = useDataScrollOverflow();
  const [expanded, setExpanded] = useState(initialActivePath || "");

  useDidUpdate(recalculate, [nav]);

  useDidUpdate(() => {
    const activePath = nav.find((item) =>
      isRouteActive(item.path, pathname),
    )?.path;

    if (activePath && expanded !== activePath) {     
      setExpanded(activePath);
    }
  }, [nav, pathname]);

  useIsomorphicEffect(() => {
    if (ref?.current) {
      const activeItem = ref.current.querySelector("[data-menu-active=true]");
      activeItem?.scrollIntoView({ block: "center" });
    }
  }, []);

  return (
    <Accordion
      value={expanded}
      onChange={setExpanded}
      className="flex flex-col overflow-hidden"
    >
      <SimpleBar
        scrollableNodeProps={{ ref }}
        className="h-full overflow-x-hidden pb-6"
        style={{ "--scroll-shadow-size": "32px" } as React.CSSProperties}
      >
        <div className="flex h-full flex-1 flex-col px-4">
          {nav.map((item) => {
            switch (item.type) {
              case NAV_TYPE_COLLAPSE:
                // Type assertion and fallback for required fields
                return (
                  <CollapsibleItem
                    key={item.path ?? item.id}
                    data={{
                      ...(item as any),
                      childs: (item as any).childs ?? [],
                      transKey: (item as any).transKey ?? "",
                    }}
                  />
                );
              case NAV_TYPE_ITEM:
                // Provide fallback for path
                return (
                  <MenuItem
                    key={item.path ?? item.id}
                    data={{
                      ...(item as any),
                      path: item.path ?? "",
                    }}
                  />
                );
              case NAV_TYPE_DIVIDER:
                return <Divider key={item.id} />;
              default:
                return null;
            }
          })}
        </div>
      </SimpleBar>
    </Accordion>
  );
}

Menu.propTypes = {
  nav: PropTypes.array,
};
