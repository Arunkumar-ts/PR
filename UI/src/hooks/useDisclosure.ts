import { useCallback, useState } from 'react'

type UseDisclosureOptions = {
    onOpen?: () => void;
    onClose?: () => void;
};
type DisclosureActions = {
  open: () => void;
  close: () => void;
  toggle: () => void;
};
export function useDisclosure(
    initialState = false,
    { onOpen, onClose }: UseDisclosureOptions = {}
):[boolean, DisclosureActions] {

    const [opened, setOpened] = useState(initialState);

    const open = useCallback(() => {
        setOpened((isOpened) => {
            if (!isOpened) {
                onOpen?.();
                return true;
            }
            return isOpened;
        });
    }, [onOpen]);

    const close = useCallback(() => {
        setOpened((isOpened) => {
            if (isOpened) {
                onClose?.();
                return false;
            }
            return isOpened;
        });
    }, [onClose]);

    const toggle = useCallback(() => {
        opened ? close() : open();
    }, [close, open, opened]);

    return [opened, { open, close, toggle }];
}
