import { useCallback, useRef } from 'react'

import { useIsomorphicEffect } from './index'

export function useEventCallback<T extends (...args: any[]) => any>(
    fn: T,
) {
    const ref = useRef<T>((() => {
        throw new Error('Cannot call an event handler while rendering.')
    }) as unknown as T)

    useIsomorphicEffect(() => {
        ref.current = fn
    }, [fn])

    return useCallback((...args: Parameters<T>): ReturnType<T> => ref.current(...args), [ref])
}
