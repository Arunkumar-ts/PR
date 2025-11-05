function getPreviousIndex(
    current: number,
    elements: Array<HTMLElement>,
    loop: boolean
): number {
    for (let i = current - 1; i >= 0; i -= 1) {
        const el = elements[i];
        if (
            !(el instanceof HTMLInputElement ||
              el instanceof HTMLButtonElement ||
              el instanceof HTMLSelectElement) ||
            !el.disabled
        ) {
            return i;
        }
    }

    if (loop) {
        for (let i = elements.length - 1; i > -1; i -= 1) {
            const el = elements[i];
            if (
                !(el instanceof HTMLInputElement ||
                  el instanceof HTMLButtonElement ||
                  el instanceof HTMLSelectElement) ||
                !el.disabled
            ) {
                return i;
            }
        }
    }

    return current;
}

function getNextIndex(
    current: number,
    elements: Array<HTMLElement>,
    loop: boolean
): number {
    for (let i = current + 1; i < elements.length; i += 1) {
        const el = elements[i];
        if (
            !(el instanceof HTMLInputElement ||
              el instanceof HTMLButtonElement ||
              el instanceof HTMLSelectElement) ||
            !el.disabled
        ) {
            return i;
        }
    }

    if (loop) {
        for (let i = 0; i < elements.length; i += 1) {
            const el = elements[i];
            if (
                !(el instanceof HTMLInputElement ||
                  el instanceof HTMLButtonElement ||
                  el instanceof HTMLSelectElement) ||
                !el.disabled
            ) {
                return i;
            }
        }
    }

    return current;
}

function findElementAncestor(
    element: HTMLElement,
    selector: string
): HTMLElement | null {
    let _element: HTMLElement | null = element;
    while ((_element = _element.parentElement) && !_element.matches(selector));
    return _element;
}

/** Validates that target element is on the same level as sibling, used to filter out children that have the same sibling selector */
function onSameLevel(
    target: HTMLElement,
    sibling: HTMLElement,
    parentSelector: string
): boolean {
    return (
        findElementAncestor(target, parentSelector) === findElementAncestor(sibling, parentSelector)
    );
}

type ScopedKeydownHandlerOptions = {
    parentSelector: string;
    siblingSelector: string;
    onKeyDown?: (event: KeyboardEvent) => void;
    loop?: boolean;
    activateOnFocus?: boolean;
    dir?: string;
    orientation?: 'horizontal' | 'vertical';
};

/**
 * Creates a scoped keydown handler for navigating or interacting with elements
 * within a specified parent container based on keyboard input.
 *
 * @returns {function(KeyboardEvent): void} A keydown event handler function.
 */
export function createScopedKeydownHandler({
    parentSelector,
    siblingSelector,
    onKeyDown,
    loop = true,
    activateOnFocus = false,
    dir = document.documentElement.dir,
    orientation,
}: ScopedKeydownHandlerOptions): (event: KeyboardEvent) => void {
    return (event: KeyboardEvent) => {
        onKeyDown?.(event);

        const elements = Array.from(
            findElementAncestor(event.currentTarget as HTMLElement, parentSelector)?.querySelectorAll(
                siblingSelector
            ) || []
        )
            .filter((node): node is HTMLElement => onSameLevel(event.currentTarget as HTMLElement, node as HTMLElement, parentSelector));

        const current = elements.findIndex((el) => event.currentTarget === el);
        const _nextIndex = getNextIndex(current, elements, loop);
        const _previousIndex = getPreviousIndex(current, elements, loop);
        const nextIndex = dir === 'rtl' ? _previousIndex : _nextIndex;
        const previousIndex = dir === 'rtl' ? _nextIndex : _previousIndex;

        switch (event.key) {
            case 'ArrowRight': {
                if (orientation === 'horizontal') {
                    event.stopPropagation();
                    event.preventDefault();
                    (elements[nextIndex] as HTMLElement).focus();
                    activateOnFocus && (elements[nextIndex] as HTMLElement).click();
                }
                break;
            }

            case 'ArrowLeft': {
                if (orientation === 'horizontal') {
                    event.stopPropagation();
                    event.preventDefault();
                    (elements[previousIndex] as HTMLElement).focus();
                    activateOnFocus && (elements[previousIndex] as HTMLElement).click();
                }
                break;
            }

            case 'ArrowUp': {
                if (orientation === 'vertical') {
                    event.stopPropagation();
                    event.preventDefault();
                    (elements[_previousIndex] as HTMLElement).focus();
                    activateOnFocus && (elements[_previousIndex] as HTMLElement).click();
                }
                break;
            }

            case 'ArrowDown': {
                if (orientation === 'vertical') {
                    event.stopPropagation();
                    event.preventDefault();
                    (elements[_nextIndex] as HTMLElement).focus();
                    activateOnFocus && (elements[_nextIndex] as HTMLElement).click();
                }

                break;
            }

            case 'Home': {
                event.stopPropagation();
                event.preventDefault();
                if (!('disabled' in elements[0]) || !(elements[0] as HTMLInputElement | HTMLButtonElement | HTMLSelectElement).disabled) {
                    (elements[0] as HTMLElement).focus();
                }
                break;
            }

            case 'End': {
                event.stopPropagation();
                event.preventDefault();
                const last = elements.length - 1;
                const lastElement = elements[last];
                if (
                    !(lastElement instanceof HTMLInputElement ||
                      lastElement instanceof HTMLButtonElement ||
                      lastElement instanceof HTMLSelectElement) ||
                    !lastElement.disabled
                ) {
                    (lastElement as HTMLElement).focus();
                }
                break;
            }
        }
    };
}
