// Import Dependencies
import { useCallback } from 'react';

// Local Imports
import { assignRef } from '@utils/dom/assignRef';

// ----------------------------------------------------------------------

import type { Ref, RefCallback } from 'react';

function mergeRefs<T = any>(...refs: Array<Ref<T> | undefined>): RefCallback<T> {
    return (node: T | null) => {
        refs.forEach((ref) => assignRef(ref, node));
    };
}

function useMergedRef<T = any>(...refs: Array<Ref<T> | undefined>): RefCallback<T> {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    return useCallback(mergeRefs<T>(...refs), refs);
}

export { assignRef, mergeRefs, useMergedRef }
