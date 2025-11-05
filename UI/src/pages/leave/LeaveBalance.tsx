import React, { useState, useEffect } from "react";
import { Card, Progress } from "@components/ui";
import { LeaveType, manualLeavebgcolors } from "@pages/leave/Leave.Enum";
import { getColorClass } from "@pages/leave/leaveUtil";
import { getRecentLeavesByEmpId } from "../../services/leave/leave.service";
import type { LeaveBalance } from "@viewmodel/leave/leavebalance.viewmodel";

const LeaveBalanceForm: React.FC<LeaveBalance> = ({
  employeeId,
  leaveTypes,
  refreshKey,
}) => {
  const [leaveTaken, setLeaveTaken] = useState<Record<string, number>>({});

  useEffect(() => {
    if (employeeId) {
      getRecentLeavesByEmpId(employeeId) // <-- Replace with your actual API function
        .then((data) => {
          setLeaveTaken(data.leaveTaken || {});
        })
        .catch((error) => {
          console.error("Error fetching leave taken data:", error);
          setLeaveTaken({});
        });
    } else {
      setLeaveTaken({});
    }
  }, [employeeId, refreshKey]);

  if (!employeeId) {
    return (
      <Card className="w-full max-w-2xl p-6 rounded-xl shadow-lg bg-white dark:bg-dark-800">
        <div className="absolute top-7 left-0 w-1 h-5 bg-blue-600 rounded-sm" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Leave Balance
        </h2>
        <div className="flex items-center justify-center h-80">
          <div className="px-6 py-4 rounded-md bg-white text-center text-lg font-semibold text-gray-600 max-w-md">
            Please select an employee to populate data.
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl p-6 rounded-xl shadow-lg bg-white dark:bg-dark-800 md:h-142 overflow-y-scroll">
      <div className="absolute top-7 left-0 w-1 h-5 bg-blue-600 rounded-sm" />
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Leave Balance
      </h2>

      {/* Table Header */}
      <div className="hidden md:grid grid-cols-12 gap-4 text-sm font-semibold text-gray-600 dark:text-gray-300 border-b pb-3 mb-2 whitespace-nowrap">
        <div className="col-span-4">Leave Type</div>
        <div className="col-span-2 text-center">Used</div>
        <div className="col-span-3 text-center">Available</div>
        <div className="col-span-3 text-center">Allowed</div>
      </div>

      {/* Leave Rows */}
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {leaveTypes.map((leave, index) => {
          const name = leave.leaveTypeName.replace(/leave/i, "").trim();
          const leaveType = leave.leaveTypeName as manualLeavebgcolors;
          const color = getColorClass(leaveType);
          const used = leaveTaken[leave.leaveTypeName.toLowerCase()] || 0; // TODO: Replace with actual used leave data
          const Available = leave.totalProvided - used;
          return (
            <div
              key={index}
              className="flex flex-col md:grid md:grid-cols-12 gap-y-2 md:gap-y-0 gap-x-4 py-4 text-sm text-gray-800 dark:text-gray-200"
            >
              <div className="flex items-center space-x-2 md:col-span-4">
                <div className={`p-1.5 rounded-full ${color}`} ></div>
                <div className="text-lg">{name}</div>
              </div>

              <div className="md:col-span-2 md:text-center flex md:block justify-between">
                <span className="block md:hidden text-gray-500">Used:</span>
                <span className="text-lg">{used}</span>
              </div>

              <div className="md:col-span-3 md:text-center flex md:block justify-between">
                <span className="block md:hidden text-gray-500">
                  Available:
                </span>
                <span className="text-lg">
                   {name === 'Unpaid' ? `-` : `${Available}`}
                 
                  </span>
              </div>

              <div className="md:col-span-3 md:text-center flex md:block justify-between">
                <span className="block md:hidden text-gray-500">
                  Allowance:
                </span>
                <span className="text-lg">
                   {name === 'Unpaid' ? `-` : `${leave.totalProvided}`}
                  </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Section */}
      <div className="flex flex-col gap-y-4 mt-6">
        {leaveTypes.map((leave, index) => {
          const name = leave.leaveTypeName.replace(/leave/i, "").trim();
          const used = leaveTaken[leave.leaveTypeName.toLowerCase()] || 0; // TODO: Replace with real used leave count
          const total = leave.totalProvided;
          const percent = total ? Math.round((used / total) * 100) : 0;

          return (
            <div
              key={index}
              className="w-full rounded-lg border border-gray-150 p-4 dark:border-dark-600 bg-white dark:bg-dark-700"
            >
              <div className="flex justify-between items-start min-w-0">
                <div className="truncate max-w-[120px]">
                  <span className="text-2xl font-medium text-gray-800">
                  {name === 'Unpaid' ? `${used}` : `${used} / ${total}`}
                   
                  </span>
                </div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {name}
                </p>
              </div>

              <Progress
                value={percent}
                manualLeaveType={name as keyof typeof LeaveType}
                classNames={{ root: "mt-3 h-2 w-full" }}
              />

              <div className="mt-2 flex justify-between text-xs text-gray-400 dark:text-dark-300">
                <p>Leave Taken</p>
                <p>{percent}%</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default LeaveBalanceForm;
