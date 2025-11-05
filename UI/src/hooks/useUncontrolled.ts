// Import Dependencies
import { useState } from "react";

// ----------------------------------------------------------------------

type UseUncontrolledProps<T> = {
    value?: T;
    defaultValue?: T;
    finalValue: T;
    onChange?: (val: T) => void;
};

export function useUncontrolled<T>({
    value,
    defaultValue,
    finalValue,
    onChange = () => {},
}: UseUncontrolledProps<T>): [T, (val: T) => void, boolean] {
    const [uncontrolledValue, setUncontrolledValue] = useState<T>(
        defaultValue !== undefined ? defaultValue : finalValue
    );

    const handleUncontrolledChange = (val: T) => {
        setUncontrolledValue(val);
        onChange?.(val);
    };

    if (value !== undefined) {
        return [value, onChange, true];
    }

    return [uncontrolledValue, handleUncontrolledChange, false];
}
