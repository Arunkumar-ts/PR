import { Avatar, Button, Card } from "@components/ui";
import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import type { EmployeeCard } from "@viewmodel/leave/employeecard.viewmodel";
import { useNavigate } from "react-router";
import { useCallback, useState } from "react";
import { deleteLeaveById } from "../../services/leave/leave.service";
import { ConfirmModal } from "@components/shared/ConfirmModal";
import { getDaysLeft } from "@pages/leave/leaveUtil"
import dayjs from "dayjs";
// ----------------------------------------------------------------------

const confirmMessages = {
  pending: {
    description:
      "Are you sure you want to delete this user? Once deleted, it cannot be restored.",
  },
  success: {
    title: "Leave Request Deleted",
  },
  error: {
    title: "Delete Failed",
    description: "An error occurred while deleting the user. Please try again.",
  },
};

type EmployeeCardWithCallback = EmployeeCard & {
  onDelete?: (id: number) => void;
};

export function EmployeeCard({
  uid,
  name,
  designation,
  dateofleave,
  leaveType,
  remainingLeave,
  reason,
  createdon,
  onDelete,
}: EmployeeCardWithCallback) {
  const leaveRequestID = uid;
  const navigate = useNavigate();

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
  const [deleteError, setDeleteError] = useState(false);

  const openModal = () => {
    setDeleteModalOpen(true);
    setDeleteError(false);
    setDeleteSuccess(false);
  };

  const closeModal = () => {
    setDeleteModalOpen(false);
  };

  const handleDeleteRows = useCallback(async () => {
    setConfirmDeleteLoading(true);
    setDeleteError(false);
    setDeleteSuccess(false);

    try {
      await deleteLeaveById(Number(leaveRequestID));
      setDeleteSuccess(true);

      // Notify parent to remove from list
      if (onDelete) {
        onDelete(Number(leaveRequestID));
      }

      setTimeout(() => {
        closeModal();
      }, 1000);
    } catch (error) {
      setDeleteError(true);
      console.error("Delete failed:", error);
    } finally {
      setConfirmDeleteLoading(false);
    }
  }, [leaveRequestID, onDelete]);

  const state = deleteError ? "error" : deleteSuccess ? "success" : "pending";

  const handleEdit = () => {
   navigate(`/leave/leaveentry`, { state:{ id: leaveRequestID } });
  };

  const maxLeave = 30;
  const progress =
    remainingLeave !== null && remainingLeave !== undefined
      ? Math.max(0, Math.min(100, (remainingLeave / maxLeave) * 100))
      : 0;

  return (
    <Card className="w-full h-full flex flex-col rounded p-0 bg-white dark:bg-gray-900">
      {/* Top Content */}
      <div className="relative w-full flex-1">
        <div className="absolute left-0 top-4 w-1 h-5 bg-blue-600" />

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-4 py-2">
          <p className="text-base font-medium text-gray-800 dark:text-gray-200">
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              {leaveType}
            </span>
          </p>

          <div className="text-[0.7rem] sm:text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded dark:bg-amber-800 dark:text-amber-200 shadow-sm w-fit">
            {getDaysLeft(dateofleave ? dateofleave.toISOString() : "")}
          </div>
        </div>

        <div className="flex items-center gap-3 px-4 py-2">
          <Avatar
            size={10}
            name={name}
            classNames={{ display: "mask is-squircle rounded-none" }}
          />
          <div>
            <p className="text-lg font-medium text-gray-800 dark:text-dark-100">
              {name}
            </p>
            <p className="text-xs text-gray-400 dark:text-dark-300">{designation}</p>
          </div>
        </div>

        <div className="w-full bg-blue-50 p-4 dark:bg-blue-800 rounded-none">
          <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <p className="text-sm flex items-center gap-1 text-gray-700 dark:text-gray-300">
                  <CalendarDaysIcon className="w-4 h-4" />
                  {dateofleave ? dayjs(dateofleave).format("DD MMM YYYY") : "N/A"}
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              Applied on {createdon ? dayjs(createdon).format("DD MMM YYYY") : "N/A"}
            </p>

            <div className="space-y-1">
              <div className="h-2 w-full rounded bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full rounded bg-green-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      
       {reason && (
  <div className="px-4 py-3">
    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
      Reason:
    </p>
    <p className="text-sm text-gray-600 dark:text-gray-400 text-justify">
      {reason}
    </p>
  </div>
)}
</div>

      {/* Action Buttons */}
      <div className="w-full flex divide-x divide-gray-150 border-t border-gray-150 dark:divide-dark-500 dark:border-dark-500 rtl:divide-x-reverse">
        <Button
          variant="flat"
          color="sucess"
          className="h-11 w-full rounded-none ltr:rounded-bl-lg rtl:rounded-br-lg"
          onClick={handleEdit}
        >
          Edit
        </Button>
        <Button
          variant="flat"
          color="error"
          className="h-11 w-full rounded-none ltr:rounded-bl-lg rtl:rounded-br-lg"
          onClick={openModal}
        >
          Delete
        </Button>
      </div>

      <ConfirmModal
        show={deleteModalOpen}
        onClose={closeModal}
        messages={confirmMessages}
        onOk={handleDeleteRows}
        confirmLoading={confirmDeleteLoading}
        state={state}
      />
    </Card>
  );
}