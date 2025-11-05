import { useState } from 'react';

export function useListState<T = any>(initialValue: T[] = []) {
    const [state, setState] = useState<T[]>(initialValue);

    const append = (...items: T[]) => setState((current) => [...current, ...items]);
    const prepend = (...items: T[]) => setState((current) => [...items, ...current]);

    const insert = (index: number, ...items: T[]) =>
        setState((current) => [...current.slice(0, index), ...items, ...current.slice(index)]);

    const apply = (fn: (item: T, index: number) => T) =>
        setState((current) => current.map((item, index) => fn(item, index)));

    const remove = (...indices: number[]) =>
        setState((current) => current.filter((_, index) => !indices.includes(index)));

    const removeWhere = (condition: (item: T, index: number) => boolean) => {
        setState((current) => current.filter((item, index) => !condition(item, index)));
    }

    const pop = () =>
        setState((current) => {
            const cloned = [...current];
            cloned.pop();
            return cloned;
        });

    const shift = () =>
        setState((current) => {
            const cloned = [...current];
            cloned.shift();
            return cloned;
        });

    const reorder = ({ from, to }: { from: number; to: number }) =>
        setState((current) => {
            const cloned = [...current];
            const item = current[from];

            cloned.splice(from, 1);
            cloned.splice(to, 0, item);

            return cloned;
        });

    const setItem = (index: number, item: T) =>
        setState((current) => {
            const cloned = [...current];
            cloned[index] = item;
            return cloned;
        });

    const setItemProp = <K extends keyof T>(index: number, prop: K, value: T[K]) =>
        setState((current) => {
            const cloned = [...current];
            cloned[index] = { ...cloned[index], [prop]: value };
            return cloned;
        });

    const setItemPropWhere = <K extends keyof T>(
        condition: (item: T, index: number) => boolean,
        prop: K,
        value: T[K]
    ) => {
        setState((current) => {
            const cloned = [...current];
            cloned.forEach((item, index) => {
                if (condition(item, index)) {
                    cloned[index] = { ...cloned[index], [prop]: value };
                }
            });
            return cloned;
        });
    }

    const applyWhere = (
        condition: (item: T, index: number) => boolean,
        fn: (item: T, index: number) => T
    ) =>
        setState((current) =>
            current.map((item, index) => (condition(item, index) ? fn(item, index) : item))
        );

    const filter = (fn: (item: T, index: number, array: T[]) => boolean) => {
        setState((current) => current.filter(fn));
    };

    return [
        state,
        {
            setState,
            append,
            prepend,
            insert,
            pop,
            shift,
            apply,
            applyWhere,
            remove,
            removeWhere,
            reorder,
            setItem,
            setItemProp,
            setItemPropWhere,
            filter,
        },
    ] as const;
}
