import { useEffect, useMemo, useRef } from 'react'
import debounce from "lodash/debounce";

import { useUnmount } from './index'

export function useDebounceCallback<T extends (...args: any[]) => any>(
    func: T,
    delay = 500,
    options?: Parameters<typeof debounce>[2],
) {
    const debouncedFunc = useRef<ReturnType<typeof debounce> | null>(null);

    useUnmount(() => {
        if (debouncedFunc.current) {
            debouncedFunc.current.cancel()
        }
    })

    const debounced = useMemo(() => {
        const debouncedFuncInstance = debounce(func, delay, options)

        const wrappedFunc = (...args: Parameters<T>) => {
            return debouncedFuncInstance(...args)
        }

        wrappedFunc.cancel = () => {
            debouncedFuncInstance.cancel()
        }

        wrappedFunc.isPending = () => {
            return !!debouncedFunc.current
        }

        wrappedFunc.flush = () => {
            return debouncedFuncInstance.flush()
        }

        return wrappedFunc
    }, [func, delay, options])

    // Update the debounced function ref whenever func, wait, or options change
    useEffect(() => {
        debouncedFunc.current = debounce(func, delay, options)
    }, [func, delay, options])

    return debounced
}