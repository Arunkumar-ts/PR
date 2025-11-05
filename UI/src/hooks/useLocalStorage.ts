import { useCallback, useState } from 'react'

import { useEventCallback, useEventListener } from './index'

const IS_SERVER = typeof window === 'undefined'

type UseLocalStorageOptions<T> = {
    initializeWithValue?: boolean
    serializer?: (value: T) => string
    deserializer?: (value: string) => T
}

export function useLocalStorage<T = unknown>(
    key: string,
    initialValue: T | (() => T),
    options: UseLocalStorageOptions<T> = {}
): [T, (value: T | ((val: T) => T)) => void, () => void] {
    const {
        initializeWithValue = true,
        serializer: customSerializer,
        deserializer: customDeserializer,
    } = options

    const serializer = useCallback(
        (value: T) => {
            if (customSerializer) {
                return customSerializer(value)
            }
            return JSON.stringify(value)
        },
        [customSerializer],
    )

    const deserializer = useCallback(
        (value: string): T | undefined => {
            if (customDeserializer) {
                return customDeserializer(value)
            }
            // Support 'undefined' as a value
            if (value === 'undefined') {
                return undefined
            }

            const defaultValue =
                initialValue instanceof Function ? (initialValue as () => T)() : initialValue

            let parsed
            try {
                parsed = JSON.parse(value)
            } catch (error) {
                console.error('Error parsing JSON:', error)
                return defaultValue // Return initialValue if parsing fails
            }

            return parsed
        },
        [customDeserializer, initialValue],
    )

    // Get from local storage then
    // parse stored json or return initialValue
    const readValue = useCallback(() => {
        const initialValueToUse =
            initialValue instanceof Function ? (initialValue as () => T)() : initialValue

        // Prevent build error "window is undefined" but keep working
        if (IS_SERVER) {
            return initialValueToUse
        }

        try {
            const raw = window.localStorage.getItem(key)
            return raw ? deserializer(raw) : initialValueToUse
        } catch (error) {
            console.warn(`Error reading localStorage key “${key}”:`, error)
            return initialValueToUse
        }
    }, [initialValue, key, deserializer])

    const [storedValue, setStoredValue] = useState<T>(() => {
        const initialValueToUse =
            initialValue instanceof Function ? (initialValue as () => T)() : initialValue
        if (initializeWithValue) {
            const value = readValue()
            return value === undefined ? initialValueToUse : value
        }
        return initialValueToUse
    })

    const setValue = useEventCallback((value: T | ((val: T) => T)) => {
        // Prevent build error "window is undefined" but keeps working
        if (IS_SERVER) {
            console.warn(
                `Tried setting localStorage key “${key}” even though environment is not a client`,
            )
            return
        }

        try {
            // Allow value to be a function so we have the same API as useState
            const prevValue = readValue();
            const initialValueToUse =
                initialValue instanceof Function ? (initialValue as () => T)() : initialValue;
            const safePrevValue = prevValue === undefined ? initialValueToUse : prevValue;
            const newValue = value instanceof Function ? (value as (val: T) => T)(safePrevValue) : value;

            // Save to local storage
            window.localStorage.setItem(key, serializer(newValue))

            // Save state
            setStoredValue(newValue)

            // We dispatch a custom event so every similar useLocalStorage hook is notified
            window.dispatchEvent(
                new StorageEvent('local-storage', { key: key })
            )
        } catch (error) {
            console.warn(`Error setting localStorage key “${key}”:`, error)
        }
    })

    const removeValue = useEventCallback(() => {
        // Prevent build error "window is undefined" but keeps working
        if (IS_SERVER) {
            console.warn(
                `Tried removing localStorage key “${key}” even though environment is not a client`,
            )
            return
        }

        const defaultValue =
            initialValue instanceof Function ? (initialValue as () => T)() : initialValue

        // Remove the key from local storage
        window.localStorage.removeItem(key)

        // Save state with default value
        setStoredValue(defaultValue)

        // We dispatch a custom event so every similar useLocalStorage hook is notified
        window.dispatchEvent(
            new StorageEvent('local-storage', { key: key })
        )
    })

    // Handler must accept Event, not StorageEvent, for useEventListener compatibility
    const handleStorageChange = useCallback(
        (event: Event) => {
            const storageEvent = event as StorageEvent
            if (storageEvent.key && storageEvent.key !== key) {
                return
            }
            const value = readValue()
            const initialValueToUse =
                initialValue instanceof Function ? (initialValue as () => T)() : initialValue
            setStoredValue(value === undefined ? initialValueToUse : value)
        },
        [key, readValue, initialValue],
    )

    // this only works for other documents, not the current one
    useEventListener('storage', handleStorageChange)

    // this is a custom event, triggered in writeValueToLocalStorage
    // See: useLocalStorage()
    useEventListener('local-storage', handleStorageChange)

    return [storedValue, setValue, removeValue]
}