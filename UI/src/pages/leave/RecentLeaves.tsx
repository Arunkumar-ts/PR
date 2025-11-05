import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Card, Avatar } from "@components/ui";
import { getInitialColorByDate } from "@pages/leave/leaveUtil";
import { getRecentLeavesByEmpId } from "../../services/leave/leave.service";
import { getDaysLeft } from "@pages/leave/leaveUtil";
import type { Leave,RecentLeaves } from "@viewmodel/leave/recentleaves.viewmodel";
import dayjs from "dayjs";


const RecentLeavesForm: React.FC<RecentLeaves> = ({ employeeID , refreshKey }) => {
  const [recentLeaves, setRecentLeaves] = useState<Leave[]>([]);
  const navigate = useNavigate();

  const ViewAll = () => {
    navigate(`/leave/leaveentrylist`);
  };
  useEffect(() => {
  if (employeeID) {
    getRecentLeavesByEmpId(employeeID)
      .then((data) => {
        const uniqueMap = new Map<string, any>();
        (data.recentLeaves || []).forEach((item: any) => {
          const key = `${item.dateOfLeave}-${item.leaveTypeName || "Leave"}`;
          if (!uniqueMap.has(key)) {
            uniqueMap.set(key, item);
          }
        });

        const formattedLeaves = Array.from(uniqueMap.values()).map(
          (item: any) => ({
            uid: String(item.leaveRequestID),
            name: item.leaveTypeName || "Leave",
            avatar: "",
            time: dayjs(item.dateOfLeave).format("DD MMM YYYY"),
            daysleft: getDaysLeft(item.dateOfLeave),
          })
        );

        setRecentLeaves(formattedLeaves);
      })
      .catch((error) => {
        console.error("Failed to fetch leaves", error);
        setRecentLeaves([]);
      });
  } else {
    setRecentLeaves([]);
  }
}, [employeeID, refreshKey]);

  return (
    <Card className="p-5 rounded-xl shadow-lg bg-white dark:bg-dark-800">
      <div className="absolute top-7 -left-0 w-1 h-5 bg-blue-600 rounded-sm" />
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Leaves
        </h2>
        <a
          style={{ cursor: "pointer" }}
          onClick={ViewAll}
          className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
        >
          View All
        </a>
      </div>

      {!employeeID ? (
        <div className="flex items-center justify-center h-80">
          <div className="px-6 py-4 text-center text-lg font-semibold text-gray-600 max-w-md">
            Please select an employee to populate data.
          </div>
        </div>
      ) : recentLeaves.length === 0 ? (
        <div className="text-center py-4 text-gray-500">
          No recent leaves found.
        </div>
      ) : (
        <div className="space-y-4">
          {recentLeaves.map((leave) => (
            <div key={leave.uid} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                 <Avatar
                          size={12}
                          initialVariant="soft"
                          date={new Date(leave.time)}
                          initialColor={getInitialColorByDate(leave.time)}
                          className="rounded-xl"
                          classNames={{
                            initial:
                              "rounded-xl border border-this-darker/5 dark:border-this-lighter/5",
                          }}
                        />
                <div>
                  <div className="text-sm font-medium text-gray-800 dark:text-white">
                    {leave.name}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {leave.time}
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-600 dark:text-white">
                {leave.daysleft}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default RecentLeavesForm;
