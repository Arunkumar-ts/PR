import { forwardRef  } from "react";
import type { ElementType } from "react";
import type {CreateTableTagComponentProps, TableComponentProps} from "@components/types/tabletagcomponentprops"
import clsx from "clsx";



export function createTableTagComponent<T extends ElementType = ElementType>({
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