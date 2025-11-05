import React, { useState } from "react";
import { Page } from "@components/ui/Page";
import { Button } from "@components/ui";
import { useLeaveData } from "@hooks/useLeaveData";
import { useLocation, useNavigate } from "react-router";
import LeaveFormSection from "@pages/leave/LeaveForm";
import RecentLeavesForm from "@pages/leave/RecentLeaves";
import LeaveBalanceForm from "@pages/leave/LeaveBalance";
import type { LeaveForm } from "@viewmodel/requests/leaveform.request.viewmodel";
import { ArrowUturnLeftIcon } from "@heroicons/react/24/solid";

const LeaveEntry: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const view = state?.view === true;
  const [leaveForm, setLeaveForm] = useState<LeaveForm>({
    employeeId: undefined,
    leaveDate: undefined,
    leaveTypeId: undefined,
    leaveSubTypeId: undefined,
    sessionId: undefined,
    reason: "",
  });

  const {
    leaveTypes,
    formattedLeaveSessions,
    formattedLeaveTypes,
    formattedLeaveSubTypes,
  } = useLeaveData();
  const [refreshKey, setRefreshKey] = useState(0);
  const handleSaveSuccess = () => setRefreshKey((prev) => prev + 1);
  return (
    <Page title="Leave Entry">
      <div className="transition-content px-6 pb-10">
        <div className="py-6 flex justify-between gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
            Leave Entry
          </h2>
           <Button color="primary" onClick={() => navigate(`/leave/leaveentrylist`)}>
              <ArrowUturnLeftIcon className="w-5 h-5 mr-2" />
              Back
            </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <LeaveFormSection
            leaveForm={leaveForm}
            setLeaveForm={setLeaveForm}
            formattedLeaveSessions={formattedLeaveSessions}
            formattedLeaveTypes={formattedLeaveTypes}
            formattedLeaveSubTypes={formattedLeaveSubTypes}
            onSaveSuccess={handleSaveSuccess}
            view={view}
          />
          <RecentLeavesForm
            employeeID={leaveForm.employeeId}
            refreshKey={refreshKey}
          />
          <LeaveBalanceForm
            employeeId={leaveForm.employeeId}
            leaveTypes={leaveTypes}
            refreshKey={refreshKey}
          />
        </div>
      </div>
    </Page>
  );
};

export default LeaveEntry;
