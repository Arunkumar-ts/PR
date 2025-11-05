import { useRef, useState } from 'react'

import { useDebounceCallback } from './useDebounceCallback'

export function useDebounceValue<T = any>(
    initialValue: T | (() => T),
    delay: number,
    options?: {
        equalityFn?: (left: T, right: T) => boolean
        [key: string]: any
    },
) {
    const eq = options?.equalityFn ?? ((left, right) => left === right)
    const unwrappedInitialValue =
        initialValue instanceof Function ? initialValue() : initialValue
    const [debouncedValue, setDebouncedValue] = useState(unwrappedInitialValue)
    const previousValueRef = useRef(unwrappedInitialValue)

    // Only pass debounce-related options to useDebounceCallback
    const { equalityFn, ...debounceOptions } = options ?? {};
    const updateDebouncedValue = useDebounceCallback(
        setDebouncedValue,
        delay,
        debounceOptions,
    )

    // Update the debounced value if the initial value changes
    if (!eq(previousValueRef.current, unwrappedInitialValue)) {
        updateDebouncedValue(unwrappedInitialValue)
        previousValueRef.current = unwrappedInitialValue
    }

    return [debouncedValue, updateDebouncedValue]
}