// Import Dependencies
import { forwardRef } from "react";
import PropTypes from "prop-types";

// Local Imports
import { createScopedKeydownHandler } from "@utils/dom/createScopedKeydownHandler";

import { useAccordionContext } from "./Accordion.context";
import { useAccordionItemContext } from "./AccordionItem.context";

interface AccordionButtonProps {
  children?: React.ReactNode | ((props: { open: boolean }) => React.ReactNode);
  disabled?: boolean;
  onKeyDown?: React.KeyboardEventHandler;
  component?: React.ElementType;
  onClick?: React.MouseEventHandler;
  className?: string | ((props: { open: boolean }) => string);
  [key: string]: any;
}

const AccordionButton = forwardRef<HTMLButtonElement, AccordionButtonProps>((props, ref) => {
  const {
    children,
    disabled,
    onKeyDown,
    component,
    onClick,
    className,
    ...rest
  } = props;

  const Component = component || "button";
  const ctx = useAccordionContext() as {
    isItemActive: (value: string) => boolean;
    onChange: (value: string) => void;
    panelId: string;
    buttonId: string;
    loop?: boolean;
  };
  const { value } = useAccordionItemContext() as { value: string };

  const isActive = ctx.isItemActive(value);

  return (
    <Component
      {...rest}
      ref={ref}
      data-accordion-control
      disabled={disabled}
      className={
        typeof className === "function"
          ? className({ open: isActive })
          : className
      }
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        ctx.onChange(value);
      }}
      type="button"
      aria-expanded={isActive}
      aria-controls={`${ctx.panelId}-${value}`}
      id={`${ctx.buttonId}-${value}`}
      onKeyDown={createScopedKeydownHandler({
        siblingSelector: "[data-accordion-control]",
        parentSelector: "[data-accordion]",
        activateOnFocus: false,
        loop: ctx.loop,
        orientation: "vertical",
        onKeyDown,
      })}
    >
      {typeof children === "function" ? children({ open: isActive }) : children}
    </Component>
  );
});

AccordionButton.displayName = "AccordionButton";

AccordionButton.propTypes = {
  className: PropTypes.any,
  children: PropTypes.any,
  disabled: PropTypes.bool,
  onKeyDown: PropTypes.func,
  component: PropTypes.elementType,
  onClick: PropTypes.func,
};

export { AccordionButton };
