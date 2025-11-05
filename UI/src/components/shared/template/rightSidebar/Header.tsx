// Import Dependencies
import PropTypes from "prop-types";
import {XMarkIcon } from "@heroicons/react/24/outline";

// Local Imports
import { Button } from "@components/ui";

// ----------------------------------------------------------------------

interface HeaderProps {
  close: () => void;
}

export function Header({ close }: HeaderProps) {

  return (
    <div className="flex items-center justify-between px-4 py-2">
      <Button
        onClick={close}
        variant="flat"
        isIcon
        className="size-6 rounded-full ltr:-mr-1 rtl:-ml-1"
      >
        <XMarkIcon className="size-4" />
      </Button>
    </div>
  );
}

Header.propTypes = {
  close: PropTypes.func,
};
