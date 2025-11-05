// Import Dependencies
import { forwardRef } from "react";
import type { HTMLAttributes, ElementType, ReactNode, JSX } from "react";
import clsx from "clsx";

// ----------------------------------------------------------------------

interface CreateTableTagComponentProps {
  className: string;
  component: keyof JSX.IntrinsicElements;
}

interface TableComponentProps<T extends ElementType = ElementType>
  extends HTMLAttributes<HTMLElement> {
  component?: T;
  className?: string;
  children?: ReactNode;
}

// ----------------------------------------------------------------------

function createTableTagComponent<T extends ElementType = ElementType>({
  className: defaultClassName,
  component: defaultComponent,
}: CreateTableTagComponentProps) {
  const Component = forwardRef<HTMLElement, TableComponentProps<T>>(
    (props, ref) => {
      const {
        component: CustomComponent,
        className,
        children,
        ...rest
      } = props;

      const Tag: ElementType = CustomComponent || defaultComponent;

      return (
        <Tag
          className={clsx(defaultClassName, className)}
          ref={ref}
          {...rest}
        >
          {children}
        </Tag>
      );
    }
  );

  Component.displayName = `Custom${defaultComponent}`;

  return Component;
}

// ----------------------------------------------------------------------

export const TBody = createTableTagComponent({
  className: "table-tbody group/tbody",
  component: "tbody",
});

export const THead = createTableTagComponent({
  className: "table-thead group/thead",
  component: "thead",
});

export const TFoot = createTableTagComponent({
  className: "table-tfoot group/tfoot",
  component: "tfoot",
});

export const Tr = createTableTagComponent({
  className: "table-tr group/tr",
  component: "tr",
});

export const Th = createTableTagComponent({
  className: "table-th group/th",
  component: "th",
});

export const Td = createTableTagComponent({
  className: "table-td group/td",
  component: "td",
});