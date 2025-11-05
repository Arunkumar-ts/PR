import {
  ExclamationTriangleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import { AnimatedTick } from "@components/shared/AnimatedTick";

export type ConfirmModalState = "pending" | "success" | "error";

export interface ConfirmMessage {
  Icon?: React.ComponentType<{ className?: string }>;
  iconClassName?: string;
  title?: string;
  description?: string;
  actionText?: string;
}

export type ConfirmMessages = Record<ConfirmModalState, ConfirmMessage>;

export const defaultConfirmMessages: ConfirmMessages = {
  pending: {
    Icon: ExclamationTriangleIcon,
    iconClassName: "text-warning",
    title: "Are you sure?",
    description:
      "Are you sure you want to delete this record? Once deleted, it cannot be restored.",
    actionText: "Delete",
  },
  success: {
    Icon: AnimatedTick,
    iconClassName: "text-success",
    title: "Record Deleted",
    description: "You have successfully deleted the record from the database.",
    actionText: "Done",
  },
  error: {
    Icon: XCircleIcon,
    iconClassName: "text-error",
    title: "Opps... Something failed.",
    description:
      "Ensure internet is on and retry. Contact support if issue remains.",
    actionText: "Retry",
  },
};
