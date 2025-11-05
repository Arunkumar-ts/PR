
import PropTypes from "prop-types";
import { NavLink, useRouteLoaderData } from "react-router";
import clsx from "clsx";
import { useBreakpointsContext } from "@contexts/breakpoint/context";
import { useSidebarContext } from "@contexts/sidebar/context";
import { Badge } from "@components/ui";

// ----------------------------------------------------------------------

type MenuItemData = {
  path: string;
  [key: string]: any;
};

export function MenuItem({ data }: { data: MenuItemData }) {
  const { path, id } = data;
  const { lgAndDown } = useBreakpointsContext() as {lgAndDown: boolean};
  const { close } = useSidebarContext() as {close: () => void};
  const title = data.title;

  const info = useRouteLoaderData("root")?.[id]?.info;

  const handleMenuItemClick = () => lgAndDown && close();

  return (
    <NavLink
      to={path}
      onClick={handleMenuItemClick}
      className={({ isActive }) =>
        clsx(
          "outline-hidden transition-colors duration-300 ease-in-out",
          isActive
            ? "font-medium text-primary-600 dark:text-primary-400"
            : "text-gray-600 hover:text-gray-900 dark:text-dark-200 dark:hover:text-dark-50",
        )
      }
    >
      {({ isActive }) => (
        <div
          data-menu-active={isActive}
          style={{ height: "34px" }}
          className="flex items-center justify-between text-xs-plus tracking-wide"
        >
          <span className="mr-1 truncate"> {title}</span>
          {info && info.val && (
            <Badge
              color={info.color}
              variant="soft"
              className="h-4.5 min-w-[1rem] shrink-0 p-[5px] text-tiny-plus"
            >
              {info.val}
            </Badge>
          )}
        </div>
      )}
    </NavLink>
  );
}

MenuItem.propTypes = {
  data: PropTypes.object,
};
