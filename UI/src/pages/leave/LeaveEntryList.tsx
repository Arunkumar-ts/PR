import { Page } from "@components/ui/Page";

import { EmployeeList } from "@pages/leave/EmployeeList";
import { CommonTable } from "@components/ui/commontable";
import { leaveColumns } from "./LeaveColumn";
import { SubRowLeave } from "./SubRowLeave";
import { useCallback, useEffect, useState } from "react";
import type { LeaveViewModal } from "@viewmodel/leave/leave.viewmodal";
import { getLeaveAll } from "@services/leave/leave.service";
import { useNavigate } from "react-router";
import { deleteLeaveById } from "@services/leave/leave.service";
import { ConfirmModal } from "@components/shared/ConfirmModal";


const LeaveEntryList = () => {
  const navigate = useNavigate();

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

  const [leaveData, setLeaveData] = useState<LeaveViewModal[]>([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
  const [deleteError, setDeleteError] = useState(false);
  const [leaveId, setLeaveID] = useState<number>(0);

  const openModal = (leaveRequestID: number) => {
    setLeaveID(leaveRequestID)
    setDeleteModalOpen(true);
    setDeleteError(false);
    setDeleteSuccess(false);
  };

  const closeModal = () => {
    setDeleteModalOpen(false);
  };

  const loadData = async () => {
    try {
      const data = await getLeaveAll();
      setLeaveData(data);
    } catch (error) {
      console.error("Failed to fetch payroll data", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDeleteRows = useCallback(async () => {
    setConfirmDeleteLoading(true);
    setDeleteError(false);
    setDeleteSuccess(false);

    try {
      await deleteLeaveById(leaveId);
      setDeleteSuccess(true);
      loadData();
      setTimeout(() => {
        closeModal();
      }, 1000);
    } catch (error) {
      setDeleteError(true);
      console.error("Delete failed:", error);
    } finally {
      setConfirmDeleteLoading(false);
    }
  }, [leaveId]);


  const onEdit = (leaveRequestID: number) => {
    navigate(`/leave/leaveentry`, {
      state: { id: leaveRequestID, view: false },
    });
  };

  const onView = (leaveRequestID: number) => {
    navigate(`/leave/leaveentry`, {
      state: { id: leaveRequestID, view: true },
    });
  };

  const state = deleteError ? "error" : deleteSuccess ? "success" : "pending";

  return (
    <>
      <Page title="Leave Entry List">
        <div className="p-4">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
            Leave Entry List
          </h2>
        </div>
        <div className="transition-content px-6 pb-10 space-y-6">
          {/* Employee List Section */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md p-4 shadow-sm">
            <EmployeeList />
          </div>

          {/* Table List Section */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md p-4 shadow-sm">
            <div className="relative inline-block mb-4">
              <div className="absolute -ml-4 left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-blue-600" />
              <h2 className=" text-base font-medium text-gray-800 dark:text-gray-100">
                Leave Summary
              </h2>
            </div>
            <div>
              <CommonTable
                data={leaveData}
                columns={leaveColumns({
                  view: (row) => onView(row?.leaveRequestID as number),
                  edit: (row) => onEdit(row?.leaveRequestID as number),
                  delete: (row) => openModal(row?.leaveRequestID as number),
                })}
                SubComponent={SubRowLeave}
              />
            </div>
          </div>
        </div>
      </Page>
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
};
export default LeaveEntryList;
