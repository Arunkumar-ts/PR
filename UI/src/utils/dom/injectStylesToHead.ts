const head = document.head || document.getElementsByTagName('head')[0];

export function insertStylesToHead(tag: HTMLStyleElement) {
    head.appendChild(tag);
}

export function removeStylesFromHead(tag: HTMLStyleElement) {
    head.removeChild(tag);
}

export function injectStyles(tag: HTMLStyleElement, css: string) {
    if ((tag as any).styleSheet) {
        (tag as any).styleSheet.cssText = css;
    } else {
        tag.appendChild(document.createTextNode(css));
    }
}

export function makeStyleTag(): HTMLStyleElement {
    const tag = document.createElement('style');
    // tag.type = 'text/css'; // 'type' is deprecated and can be omitted
    return tag;
}
