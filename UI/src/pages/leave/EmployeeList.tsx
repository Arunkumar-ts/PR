// Import Dependencies
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import { Fragment, useEffect, useState } from "react";
// Local Imports
import { Button } from "@components/ui";
import { EmployeeCard } from "@pages/leave/EmployeeCard";

import {
  getRecentLeavesAll,
  deleteLeaveById,
} from "../../services/leave/leave.service";
// ----------------------------------------------------------------------
import type { LeaveViewModal } from "@viewmodel/leave/leave.viewmodal";

export function EmployeeList() {
  const [employees, setEmployees] = useState<LeaveViewModal[]>([]);
  const [showAll, setShowAll] = useState<boolean>(false);

  useEffect(() => {
    LoadLeaveList();
  }, [showAll]);

  const handleDelete = async (deletedId: number) => {
    try {
      await deleteLeaveById(deletedId);
      setEmployees((prev) =>
        prev.filter((item) => Number(item.leaveRequestID) !== deletedId)
      );
    } catch (error) {
      console.error("Failed to delete leave request:", error);
      alert("Failed to delete. Please try again.");
    }
  };

  const LoadLeaveList = async () => {
    try {
      const data = await getRecentLeavesAll(showAll);
      setEmployees(data.recentLeaves || []);
    } catch (error) {
      console.error("Failed to fetch all leaves:", error);
    }
  };
  return (
    <div className="mt-4 sm:mt-5 lg:mt-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-1 h-5 -ml-4 bg-blue-600" />
          <h2 className="truncate text-base font-medium tracking-wide text-gray-800 dark:text-dark-100">
            Recent Leaves
          </h2>
        </div>

        {/* Right side: View All button */}
        <a
          style={{ cursor: "pointer" }}
          className="inline-block text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md shadow-sm dark:bg-blue-500 dark:hover:bg-blue-600"
          onClick={() => setShowAll(true)}
        >
          View All
        </a>
      </div>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.leaveRequestID}
            uid={Number(employee.leaveRequestID)}
            name={employee.employeeName ?? ""}
            designation={employee.designation ?? ""}
            avatar={employee.avatar ?? ""}
            dateofleave={
              employee.dateOfLeave ? new Date(employee.dateOfLeave) : null
            }
            leaveType={employee.leaveTypeName ?? ""}
            remainingLeave={7}
            reason={employee.notes}
            createdon={employee.createdOn}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export function ActionMenu() {
  return (
    <Menu
      as="div"
      className="relative inline-block text-left ltr:-mr-1.5 rtl:-ml-1.5"
    >
      <MenuButton
        as={Button}
        variant="flat"
        isIcon
        className="size-8 rounded-full"
      >
        <EllipsisVerticalIcon className="size-5" />
      </MenuButton>
      <Transition
        as={Fragment}
        enter="transition ease-out"
        enterFrom="opacity-0 translate-y-2"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-2"
      >
        <MenuItems className="absolute z-100 mt-1.5 min-w-[10rem] rounded-lg border border-gray-300 bg-white py-1 shadow-lg shadow-gray-200/50 outline-hidden focus-visible:outline-hidden dark:border-dark-500 dark:bg-dark-700 dark:shadow-none ltr:right-0 rtl:left-0">
          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "bg-gray-100 text-gray-800 dark:bg-dark-600 dark:text-dark-100"
                )}
              >
                <span>Action</span>
              </button>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "bg-gray-100 text-gray-800 dark:bg-dark-600 dark:text-dark-100"
                )}
              >
                <span>Another action</span>
              </button>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "bg-gray-100 text-gray-800 dark:bg-dark-600 dark:text-dark-100"
                )}
              >
                <span>Other action</span>
              </button>
            )}
          </MenuItem>

          <hr className="mx-3 my-1.5 h-px border-gray-150 dark:border-dark-500" />

          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "bg-gray-100 text-gray-800 dark:bg-dark-600 dark:text-dark-100"
                )}
              >
                <span>Separated action</span>
              </button>
            )}
          </MenuItem>
        </MenuItems>
      </Transition>
    </Menu>
  );
}
