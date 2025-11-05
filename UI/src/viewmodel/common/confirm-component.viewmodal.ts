import type { ConfirmMessages,ConfirmModalState, } from "./confirmmodalmessage";

export interface ConfirmComponentViewModal {
  onOk: () => void;
  state: ConfirmModalState;
  messages?: ConfirmMessages;
  confirmLoading?: boolean;
  onClose: () => void;
  focusRef: React.RefObject<HTMLButtonElement | null>;
}