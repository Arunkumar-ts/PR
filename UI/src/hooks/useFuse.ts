import Fuse from 'fuse.js';
import { useMemo, useState, useDeferredValue } from 'react';

export function useFuse(list:any, options:any) {
    // defining our query state in there directly
    const [query, setQuery] = useState('');
    const defferedQuery = useDeferredValue(query)

    // removing custom options from Fuse options object
    // NOTE: `limit` is actually a `fuse.search` option, but we merge all options for convenience
    const { limit, matchAllOnEmptyQuery, ...fuseOptions } = options;

    // let's memoize the fuse instance for performances
    const fuse = useMemo(
        () => new Fuse(list, fuseOptions),
        [list, fuseOptions]
    );

    const result = useMemo(
        () => !defferedQuery && matchAllOnEmptyQuery
            ? list.slice(0, limit).map((item: any, refIndex: number) => ({ item, refIndex }))
            : fuse.search(defferedQuery.toString().trim(), { limit }),
        [fuse, limit, matchAllOnEmptyQuery, defferedQuery, list]
    );

    const loading = defferedQuery !== query

    return {
        result,
        query: defferedQuery,
        loading,
        setQuery,
    };
}
