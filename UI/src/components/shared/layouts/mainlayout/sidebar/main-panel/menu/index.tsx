// Import Dependencies
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

// Local Imports
import { NAV_TYPE_ITEM } from "@constants/app.constant";
import { ScrollShadow } from "@components/ui";
import { useSidebarContext } from "@contexts/sidebar/context";
import { Item } from "./Item";

import type { ElementType } from "react";

type NavItem = {
  id: string;
  Icon: ElementType;
  path: string;
  type: string;
  title: string;
  transKey: string;
  linkProps?: Record<string, any>;
};

interface MenuProps {
  nav: NavItem[];
  activeSegment: string;
  setActiveSegment: (path: string) => void;
}

export function Menu({ nav, setActiveSegment, activeSegment }: MenuProps) {
  const { t } = useTranslation();
  const { isExpanded, open } = useSidebarContext() as { isExpanded: boolean; open: () => void };

  const handleSegmentSelect = (path: string) => {
    setActiveSegment(path);
    if (!isExpanded) {
      open();
    }
  };

  const getProps = ({ path, type, title, transKey, linkProps }: NavItem) => {
    const isLink = type === NAV_TYPE_ITEM;

    return {
      component: isLink ? Link : "button" as ElementType,
      ...(isLink && { to: path, ...linkProps }),
      onClick: !isLink ? () => handleSegmentSelect(path) : undefined,
      isActive: path === activeSegment,
      title: t(transKey) || title,
      path,
    };
  };

  return (
    <ScrollShadow
      data-root-menu
      className="hide-scrollbar flex w-full grow flex-col items-center space-y-4 overflow-y-auto pt-5 lg:space-y-3 xl:pt-5 2xl:space-y-4"
    >
      {nav.map((item) => {
        return (
          <Item
            key={item.path}
            {...getProps(item)}
            id={item.id}
            Icon={item.Icon}
          />
        );
      })}
    </ScrollShadow>
  );
}

Menu.propTypes = {
  nav: PropTypes.array,
  activeSegment: PropTypes.string,
  setActiveSegment: PropTypes.func,
};
