import type { ConfirmMessages, } from "./confirmmodalmessage";

export interface DeleteConfirmViewModal {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
  confirmLoading?: boolean;
  className?: string;
  state: "pending" | "success" | "error";
  messages?: ConfirmMessages;
};