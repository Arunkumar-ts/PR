import { useState } from 'react';

export function useClipboard({ timeout = 2000 }: { timeout?: number } = {}) {
    const [error, setError] = useState<Error | null>(null);
    const [copied, setCopied] = useState<boolean>(false);
    const [copyTimeout, setCopyTimeout] = useState<number | undefined>(undefined);

    const handleCopyResult = (value: boolean) => {
        if (copyTimeout !== undefined) {
            clearTimeout(copyTimeout);
        }
        const timeoutId = window.setTimeout(() => setCopied(false), timeout);
        setCopyTimeout(timeoutId);
        setCopied(value);
    };

    const copy = (valueToCopy: string) => {
        if ('clipboard' in navigator) {
            navigator.clipboard
                .writeText(valueToCopy)
                .then(() => handleCopyResult(true))
                .catch((err: Error) => setError(err));
        } else {
            setError(new Error('useClipboard: navigator.clipboard is not supported'));
        }
    };

    const reset = () => {
        setCopied(false);
        setError(null);
        if (copyTimeout !== undefined) {
            clearTimeout(copyTimeout);
        }
    };

    return { copy, reset, error, copied };
}
