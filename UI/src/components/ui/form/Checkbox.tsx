// Import Dependencies
import { forwardRef, useEffect, useRef } from "react";
import type { InputHTMLAttributes, ReactNode, LabelHTMLAttributes } from "react";
import clsx from "clsx";

// ----------------------------------------------------------------------

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "color" | "type"> {
  variant?: "outlined" | "basic";
  unstyled?: boolean;
  color?: "primary" | "secondary" | "info" | "success" | "warning" | "error";
  type?: string;
  className?: string;
  classNames?: {
    label?: string;
    labelText?: string;
    input?: string;
  };
  label?: ReactNode;
  disabled?: boolean;
  indeterminate?: boolean;
  labelProps?: LabelHTMLAttributes<HTMLLabelElement>;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>((props, ref) => {
  const {
    variant = "basic",
    unstyled,
    color = "primary",
    type = "checkbox",
    className,
    classNames = {},
    label,
    disabled,
    indeterminate,
    labelProps,
    ...rest
  } = props;

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = !!indeterminate;
  }, [indeterminate]);

  const mergedRef = (node: HTMLInputElement) => {
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
    inputRef.current = node;
  };

  const inputElement = (
    <input
      ref={mergedRef}
      type={type}
      disabled={disabled}
      className={clsx(
        "form-checkbox",
        classNames?.input,
        className
      )}
      {...rest}
    />
  );

  if (label) {
    return (
      <label
        className={clsx(
          "input-label inline-flex items-center gap-2",
          classNames?.label,
        )}
        {...labelProps}
      >
        {inputElement}
        <span className={clsx("label", classNames?.labelText)}>{label}</span>
      </label>
    );
  }

  return inputElement;
});

Checkbox.displayName = "Checkbox";

export { Checkbox };
