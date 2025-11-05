export function assignRef<T = any>(
    ref: React.Ref<T> | undefined | null,
    value: T
) {
    if (typeof ref === 'function') {
        ref(value);
    } else if (typeof ref === 'object' && ref !== null && 'current' in ref) {
        (ref as React.MutableRefObject<T>).current = value;
    }
}
