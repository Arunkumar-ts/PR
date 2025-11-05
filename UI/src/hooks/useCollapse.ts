import { useState, useRef } from 'react';
import { flushSync } from 'react-dom';
import { mergeRefs, useDidUpdate } from './index';

function getAutoHeightDuration(height:number) {
    const constant = height / 36;
    return Math.round((4 + 15 * constant ** 0.25 + constant / 5) * 10);
}

export function getElementHeight(el: React.RefObject<HTMLElement>) {
    return el?.current ? el.current.scrollHeight : 'auto';
}

type CollapseProps = {
    transitionDuration?: number;
    transitionTimingFunction?: string;
    onTransitionEnd?: () => void;
    opened: boolean;
    min?: string;
};

type StyleType = React.CSSProperties & { height?: string | number };

type GetCollapsePropsArg = {
    style?: React.CSSProperties;
    refKey?: string;
    [key: string]: any;
};

export function useCollapse({
    transitionDuration,
    transitionTimingFunction = "cubic-bezier(0.4, 0.0, 0.2, 1)",
    onTransitionEnd = () => { },
    opened,
    min = '0px'
}: CollapseProps) {
    const el = useRef<HTMLElement>(null);
    const collapsedHeight = min;
    const collapsedStyles: StyleType = {
        display: min === "0px" ? 'none' : undefined,
        height: collapsedHeight,
        overflow: 'hidden',
    };
    const [styles, setStylesRaw] = useState<StyleType>(opened ? {} : collapsedStyles);

    const setStyles = (newStyles: StyleType) => {
        flushSync(() => setStylesRaw(newStyles));
    };

    const mergeStyles = (newStyles: StyleType) => {
        setStyles({ ...styles, ...newStyles });
    };

    function getTransitionStyles(height: number): React.CSSProperties {
        const _duration = transitionDuration || Math.min(getAutoHeightDuration(height), 500);
        return {
            transition: `height ${_duration}ms ${transitionTimingFunction}`,
        };
    }

    function safeRaf(cb: FrameRequestCallback) {
        if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
            return window.requestAnimationFrame(cb);
        } else {
            // fallback for SSR or test
            setTimeout(cb, 16);
        }
    }

    useDidUpdate(() => {
        if (opened) {
            safeRaf(() => {
                mergeStyles({ willChange: 'height', display: 'block', overflow: 'hidden' });
                safeRaf(() => {
                    const height = getElementHeight(el as React.RefObject<HTMLElement>);
                    mergeStyles({ ...getTransitionStyles(typeof height === 'number' ? height : 0), height });
                });
            });
        } else {
            safeRaf(() => {
                const height = getElementHeight(el as React.RefObject<HTMLElement>);
                mergeStyles({ ...getTransitionStyles(typeof height === 'number' ? height : 0), willChange: 'height', height });
                safeRaf(() => mergeStyles({ height: collapsedHeight, overflow: 'hidden' }));
            });
        }
    }, [opened]);

    const handleTransitionEnd = (e: React.TransitionEvent<HTMLElement>) => {
        if (e.target !== el.current || e.propertyName !== 'height') {
            return;
        }

        if (opened) {
            const height = getElementHeight(el as React.RefObject<HTMLElement>);

            if (typeof styles.height !== 'undefined' && height === styles.height) {
                setStyles({});
            } else {
                mergeStyles({ height });
            }

            onTransitionEnd();
        } else if (typeof styles.height !== 'undefined' && styles.height === collapsedHeight) {
            setStyles(collapsedStyles);
            onTransitionEnd();
        }
    };

    function getCollapseProps({ style = {}, refKey = 'ref', ...rest }: GetCollapsePropsArg = {}) {
        const theirRef = (rest as any)[refKey];
        return {
            'aria-hidden': !opened,
            ...rest,
            [refKey]: mergeRefs(el, theirRef),
            onTransitionEnd: handleTransitionEnd,
            style: { boxSizing: 'border-box', ...style, ...styles },
        };
    }

    return getCollapseProps;
}
