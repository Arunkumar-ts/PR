
import clsx from "clsx";

// ----------------------------------------------------------------------

type InputErrorMsgProps = {
  when?: any;
  children?: React.ReactNode;
  className?: string;
};

export function InputErrorMsg({children, className }: InputErrorMsgProps) {
  return  (
    <span
      className={clsx(
        "input-text-error mt-1 text-xs text-error dark:text-error-lighter",
        className,
      )}
    >
      {children}
    </span>
  );
}

