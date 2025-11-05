// Import Dependencies
import PropTypes from "prop-types";
import { useRef, forwardRef } from "react";

// Local Imports
import { useMergedRef } from "@hooks/index";

// ----------------------------------------------------------------------

interface UploadProps {
  onChange?: (files: File[] | File | null) => void;
  children: (args: { onClick: () => void; disabled?: boolean }) => React.ReactNode;
  multiple?: boolean;
  accept?: string;
  name?: string;
  form?: string;
  disabled?: boolean;
  capture?: string;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  [key: string]: any;
}

const Upload = forwardRef<HTMLInputElement, UploadProps>((props, ref) => {
  const {
    onChange = () => {},
    children,
    multiple,
    accept,
    name,
    form,
    disabled,
    capture,
    inputProps,
    ...rest
  } = props;
  const inputRef = useRef<HTMLInputElement>(null);

  const onClick = () => {
    if (!disabled && inputRef.current) {
      inputRef.current.click();
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.currentTarget.files;
    if (!files) {
      onChange(multiple ? [] : null);
      return;
    }
    if (multiple) {
      onChange(Array.from(files));
    } else {
      onChange(files[0] || null);
    }
  };

  return (
    <>
      {children({ onClick, disabled, ...rest })}

      <input
        hidden
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        ref={useMergedRef(ref, inputRef)}
        name={name}
        form={form}
        capture={capture}
        {...inputProps}
      />
    </>
  );
});

Upload.displayName = "Upload";

Upload.propTypes = {
  onChange: PropTypes.func,
  children: PropTypes.func.isRequired,
  accept: PropTypes.string,
  multiple: PropTypes.bool,
  disabled: PropTypes.bool,
  capture: PropTypes.string,
  name: PropTypes.string,
  form: PropTypes.string,
  inputProps: PropTypes.object,
};

export { Upload };
