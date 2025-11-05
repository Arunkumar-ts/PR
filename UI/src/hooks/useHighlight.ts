import { useMemo } from "react"

const escapeRegexp = (term: string): string =>
    term.replace(/[|\\{}()[\]^$+*?.-]/g, (char: string) => `\\${char}`)

function buildRegex(query: string[]): RegExp | null {
    const _query = query
        .filter((text: string) => text.trim().length !== 0)
        .map((text: string) => escapeRegexp(text.trim()))
    if (!_query.length) {
        return null
    }

    return new RegExp(`(${_query.join("|")})`, "ig")
}

interface HighlightWordsProps {
    text: string;
    query: string | string[];
}

interface HighlightedPart {
    text: string;
    match: boolean;
}

export function highlightWords({ text, query }: HighlightWordsProps): HighlightedPart[] {
    const regex = buildRegex(Array.isArray(query) ? query : [query])
    if (!regex) {
        return [{ text, match: false }]
    }
    const result = text.split(regex).filter(Boolean)
    return result.map((str: string) => ({ text: str, match: regex.test(str) }))
}

interface UseHighlightProps {
    text: string;
    query: string | string[];
}

export function useHighlight(props: UseHighlightProps): HighlightedPart[] {
    const { text, query } = props
    return useMemo(() => highlightWords({ text, query }), [text, query])
}
