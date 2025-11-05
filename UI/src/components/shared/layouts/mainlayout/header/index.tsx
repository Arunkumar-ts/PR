
import clsx from "clsx";

import { SidebarToggleBtn } from "@components/ui/SidebarToggleBtn";
import { RightSidebar } from "@components/shared/template/rightSidebar/index";
import { useThemeContext } from "@contexts/theme/context";

type ThemeContextType = {
  cardSkin: string;
}

export function Header() {
  const { cardSkin } = useThemeContext() as ThemeContextType;

  return (
    <header
      className={clsx(
        "app-header transition-content sticky top-0 z-20 flex h-[65px] shrink-0 items-center justify-between border-b border-gray-200 bg-white/80 px-(--margin-x) backdrop-blur-sm backdrop-saturate-150 dark:border-dark-600",
        cardSkin === "shadow-sm" ? "dark:bg-dark-750/80" : "dark:bg-dark-900/80",
      )}
    >
      <SidebarToggleBtn />

      <div className="flex items-center gap-2 ltr:-mr-1.5 rtl:-ml-1.5">

        <RightSidebar />
    
      </div>
    </header>
  );
}
