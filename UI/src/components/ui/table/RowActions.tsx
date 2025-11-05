import { useState, useCallback } from "react";
import { EyeIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router";
import { ConfirmModal } from "@components/shared/ConfirmModal";
import { Button } from "@components/ui";
import type { RowActionsProps } from "@components/types/rowactionprops";
import { deleteLeaveById } from "../../../services/leave/leave.service";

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

export function RowActions({ row, table }: RowActionsProps) {
  const leaveRequestID = row.original.leaveRequestID;
  const navigate = useNavigate();

  const onEdit = () => {
    navigate(`/leave/leaveentry`, {
      state: { id: leaveRequestID, view: false },
    });
  };
  const onView = () => {
    navigate(`/leave/leaveentry`, {
      state: { id: leaveRequestID, view: true },
    });
  };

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
      await deleteLeaveById(leaveRequestID);
      setDeleteSuccess(true);
      table.options.meta?.deleteRow(row);
      setTimeout(() => {
        closeModal();
      }, 1000);
    } catch (error) {
      setDeleteError(true);
      console.error("Delete failed:", error);
    } finally {
      setConfirmDeleteLoading(false);
    }
  }, [leaveRequestID, row, table]);

  const state = deleteError ? "error" : deleteSuccess ? "success" : "pending";

  return (
    <>
      <div className="flex space-x-2">
        <Button variant="outlined" onClick={onView}>
          <EyeIcon className="mr-1 h-4 w-4 text-blue-500 stroke-blue-600 stroke-[2.5]" />
        </Button>

        <Button variant="outlined" onClick={onEdit}>
          <PencilIcon className="mr-1 h-4 w-4 text-green-500 stroke-green-500 stroke-[2.5]" />
        </Button>

        <Button variant="outlined" onClick={openModal}>
          <TrashIcon className="mr-1 h-4 w-4 text-red-500 stroke-red-600 stroke-[2.5]" />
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
    </>
  );
}
