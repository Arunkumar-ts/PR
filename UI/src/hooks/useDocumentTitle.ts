import { useRef } from 'react'

import { useIsomorphicEffect, useUnmount } from './index'

type UseDocumentTitleOptions = {
    preserveTitleOnUnmount?: boolean;
};

export function useDocumentTitle(
    title: string,
    options: UseDocumentTitleOptions = {},
) {
    const { preserveTitleOnUnmount = true } = options;
    const defaultTitle = useRef<string | null>(null);

    useIsomorphicEffect(() => {
        defaultTitle.current = window.document.title
    }, [])

    useIsomorphicEffect(() => {
        window.document.title = title
    }, [title])

    useUnmount(() => {
        if (!preserveTitleOnUnmount && defaultTitle.current) {
            window.document.title = defaultTitle.current
        }
    })
}
