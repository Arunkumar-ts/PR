
import type { ConfirmMessages,ConfirmModalState, } from "./confirmmodalmessage";

export interface ConfirmViewModal {
  show: boolean;
  onClose: () => void;
  onOk: () => void;
  confirmLoading?: boolean;
  className?: string;
  state: ConfirmModalState;
  messages?: ConfirmMessages;
}


