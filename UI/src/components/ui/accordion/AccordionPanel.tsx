// Import Dependencies
import PropTypes from "prop-types";
import { forwardRef } from "react";

// Local Imports
import { Collapse } from "@components/ui";

import { useAccordionContext } from "./Accordion.context";
import { useAccordionItemContext } from "./AccordionItem.context";

// ----------------------------------------------------------------------

interface AccordionPanelProps {
  children?: React.ReactNode | ((props: { open: boolean }) => React.ReactNode);
  className?: string | ((props: { open: boolean }) => string);
  collapseProps?: Record<string, any>;
  [key: string]: any;
}

interface AccordionContextType {
  isItemActive: (value: any) => boolean;
  transitionDuration?: number;
  panelId: string;
  buttonId: string;
}

interface AccordionItemContextType {
  value: any;
}

const AccordionPanel = forwardRef<HTMLDivElement, AccordionPanelProps>((props, ref) => {
  const { children, className, collapseProps, ...rest } = props;
  const ctx = useAccordionContext() as AccordionContextType;
  const { value } = useAccordionItemContext() as AccordionItemContextType;

  const isActive = ctx.isItemActive(value);

  return (
    <Collapse
      {...collapseProps}
      ref={ref}
      in={ctx.isItemActive(value)}
      transitionDuration={ctx.transitionDuration}
      role="panel"
      id={`${ctx.panelId}-${value}`}
      aria-labelledby={`${ctx.buttonId}-${value}`}
    >
      <div
        className={
          typeof className === "function"
            ? className({ open: isActive })
            : className
        }
        {...rest}
      >
        {typeof children === "function"
          ? children({ open: isActive })
          : children}
      </div>
    </Collapse>
  );
});

AccordionPanel.displayName = "AccordionPanel";

AccordionPanel.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  collapseProps: PropTypes.object,
};

export { AccordionPanel };
