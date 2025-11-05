import React, { useEffect, useState } from "react";
import { Card, Box, Button } from "@components/ui";
import { Combobox, DatePicker, Select, Textarea } from "@components/ui/form";
import {
  insertLeaveRequest,
  updateLeaveRequest,
  getEmployeeList,
  getLeaveById,
} from "../../services/leave/leave.service";
import type { Leaveform } from "@viewmodel/leave/leaveform.viewmodel";
import { useForm, Controller } from "react-hook-form";
import { leaveSchema } from "./Schema";
import { yupResolver } from "@hookform/resolvers/yup";
import dayjs from "dayjs";
import { toast } from "sonner";
import { useLocation, useNavigate } from "react-router";
import type { ReturnResponse } from "@viewmodel/responses/common/return.response";

const LeaveFormSection: React.FC<Leaveform & { view?: boolean }> = ({
  leaveForm,
  setLeaveForm,
  formattedLeaveTypes,
  formattedLeaveSubTypes,
  formattedLeaveSessions,
  onSaveSuccess,
  view = false,
}) => {
  const [employeeOptions, setEmployeeOptions] = useState<
    { employeeId: number; name: string }[]
  >([]);
  const [search, setSearch] = useState("");
  const today = new Date();
  let startDate = dayjs().startOf("month").toDate();
  
  if(today.getDate() < 10) {
    startDate = dayjs().startOf("month").add(-1, "month").toDate();
  }

  const { state } = useLocation();
  const leaveRequestID = state?.id;
  const navigate = useNavigate();

  const {
    register,
    reset,
    setValue,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(leaveSchema),
    defaultValues: {
      employeeId: undefined,
      leaveDate: undefined,
      leaveTypeId: undefined,
      leaveSubTypeId: undefined,
      sessionId: undefined,
      reason: "",
    },
  });

  useEffect(() => {
    const id = Number(leaveRequestID);
    if (!id) {
      GetEmployees(5);
    }
    if (!id) return;

    const fetchLeaveData = async () => {
      try {
        GetEmployees(Number.MAX_SAFE_INTEGER);
        const leaveData = await getLeaveById(id);
        const leave = Array.isArray(leaveData) ? leaveData[0] : leaveData;
        setValue("employeeId", Number(leave?.employeeID));
        if (leave?.dateOfLeave) {
          setValue("leaveDate", new Date(leave.dateOfLeave));
        }
        setValue("leaveTypeId", Number(leave.leaveTypeID));
        setValue("leaveSubTypeId", Number(leave.leaveSubTypeID));
        setValue("sessionId", Number(leave.leaveSessionID) ?? undefined);
        setValue("reason", leave.notes);
        setLeaveForm({
          employeeId: leave?.employeeID,
          leaveDate: leave?.dateOfLeave
            ? new Date(leave.dateOfLeave)
            : undefined,
          leaveTypeId: leave?.leaveTypeID,
          leaveSubTypeId: leave?.leaveSubTypeID,
          sessionId: leave?.leaveSessionID ?? undefined,
          reason: leave?.notes,
        });
      } catch (error) {
        console.error("Failed to load leave request:", error);
      }
    };

    fetchLeaveData();
  }, [search]);

  const GetEmployees = async (pageSize: number) => {
    try {
      const result = await getEmployeeList({
        pageIndex: 1,
        pageSize: pageSize,
        searchString: search,
      });

      if (result?.items) {
        const data = result.items.map((item) => {
          return {
            employeeId: item.employeeId,
            name: item.employeeName,
          };
        });
        setEmployeeOptions(data);
      } else {
        setEmployeeOptions([]);
      }
    } catch (error) {
      setEmployeeOptions([]);
    }
  };
  const resetLeaveFormExceptEmployee = () => {
    setLeaveForm((prev) => ({
      ...prev,
      employeeId: undefined,
      leaveDate: undefined,
      leaveTypeId: undefined,
      leaveSubTypeId: undefined,
      sessionId: undefined,
      reason: "",
      notes: "",
    }));
    reset({
      employeeId: undefined,
      leaveDate: undefined,
      leaveTypeId: undefined,
      leaveSubTypeId: undefined,
      sessionId: undefined,
      reason: "",
    });
  };

  const onCancel = async () => {
    resetLeaveFormExceptEmployee();
  };
  const onBack = async () => {
    resetLeaveFormExceptEmployee();
    navigate(`/leave/leaveentrylist`);
  };
  const onSubmit = async () => {
    try {
      const payload = {
        employeeID: leaveForm.employeeId,
        dateOfLeave: dayjs(leaveForm.leaveDate).format("YYYY-MM-DD"),
        leaveTypeID: leaveForm.leaveTypeId,
        leaveSubTypeID: leaveForm.leaveSubTypeId,
        leaveSessionID: leaveForm.sessionId === 0 ? undefined : leaveForm.sessionId,
        notes: leaveForm.reason || "",
      };
      let response: ReturnResponse|null = null;

      if (leaveRequestID) {
        response = await updateLeaveRequest(Number(leaveRequestID), payload);
      } else {
        response = await insertLeaveRequest(payload);
      }
      if (response?.code === 200 || response?.code === 201) {
        toast.success(
          leaveRequestID
            ? "Leave updated successfully."
            : "Leave saved successfully.",
          {
            className: "soft-color",
            position: "top-right",
          }
        );
        resetLeaveFormExceptEmployee();
        onSaveSuccess?.();
      } else {
        toast.error(response?.message, {
          className: "soft-color",
          position: "top-right",
        });
      }
    } catch (error) {
      console.error("Save error:", error);
      toast.error("An error occurred while saving the leave.", {
        className: "soft-color",
        position: "top-right",
      });
    }
  };

  return (
    <Card className="p-1 rounded-xl shadow-lg bg-white dark:bg-dark-800">
      <div className="flex flex-col p-1 space-y-3">
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <Box className="rounded-lg bg-white dark:bg-dark-500 p-3">
            <div className="absolute top-4 -left-2 w-1.25 h-5 bg-blue-600 rounded-sm" />
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Leave Entry
              </h2>
              
            </div>
            <div className="space-y-4">
              <Controller
                {...register("employeeId")}
                control={control}
                name="employeeId"
                render={({ field: { onChange, value, ...rest } }) => (
                  <Combobox
                    data={employeeOptions}
                    displayField="name"
                    placeholder="Select employee"
                    searchFields={["name"]}
                    search={search}
                    setSearch={setSearch}
                    value={
                      employeeOptions.find((emp) => emp.employeeId === value) ||
                      null
                    }
                    onChange={(val: any) => {
                      setLeaveForm((prev) => ({
                        ...prev,
                        employeeId: val?.employeeId ?? undefined,
                      }));
                      onChange(val?.employeeId ?? undefined);
                    }}
                    disabled={view}
                    error={errors.employeeId?.message}
                    {...rest}
                  />
                )}
              />

              <Controller
                render={({ field: { onChange, value, ...rest } }) => (
                  <DatePicker
                    {...register("leaveDate")}
                     onChange={(val: any) => {
                      setLeaveForm((prev) => ({
                        ...prev,
                        leaveDate: val ?? undefined,
                      }));
                      onChange(val ?? undefined);
                    }}
                    value={value || ""}
                    label="Leave Date"
                    error={errors?.leaveDate?.message}
                    options={{
                      dateFormat: "d/m/Y",
                      allowInput: true,
                      enableTime: false,
                      time_24hr: false,
                      utc: false,
                      disable: [
                        (date: Date) => {
                          date.setHours(0, 0, 0, 0);
                          if (date < startDate) return true;
                          return false;
                        },
                      ],
                    }}
                    disabled={view}
                    placeholder="Choose date..."
                    {...rest}
                  />
                )}
                control={control}
                name="leaveDate"
              />

              <Select
                {...register("leaveTypeId")}
                label="Leave Type"
                data={formattedLeaveTypes}
                value={leaveForm.leaveTypeId ?? " "}
                onChange={(e) =>
                  setLeaveForm((prev) => ({
                    ...prev,
                    leaveTypeId: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  }))
                }
                disabled={view}
                error={errors?.leaveTypeId?.message}
              />

              <Select
                {...register("leaveSubTypeId")}
                label="Leave Subtype"
                data={formattedLeaveSubTypes}
                value={leaveForm.leaveSubTypeId ?? ""}
                onChange={(e) =>
                  setLeaveForm((prev) => ({
                    ...prev,
                    leaveSubTypeId: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  }))
                }
                disabled={view}
                error={errors?.leaveSubTypeId?.message}
              />
{leaveForm.leaveSubTypeId === 2 && (
<Select
                {...register("sessionId")}
                label="Leave Session"
                data={formattedLeaveSessions}
                value={leaveForm.sessionId ?? " "}
                onChange={(e) =>
                  setLeaveForm((prev) => ({
                    ...prev,
                    sessionId: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  }))
                }
                disabled={view}
                error={errors?.sessionId?.message}
              />
)}
              

              <Textarea
                {...register("reason")}
                rows={4}
                label="Reason"
                value={leaveForm.reason}
                onChange={(e) =>
                  setLeaveForm((prev) => ({
                    ...prev,
                    reason: e.target.value,
                  }))
                }
                disabled={view}
                placeholder="Enter Leave Reason"
                error={errors?.reason?.message}
              />
            </div>
          </Box>
          {!view && (
            <Box className="rounded-lg bg-white dark:bg-dark-500 p-3">
              <div className="flex justify-between items-center">
                <div className="flex space-x-1">
                  <Button
                    type="submit"
                    className="min-w-[5rem]"
                    color="primary"
                  >
                    Save
                  </Button>
                  <Button
                    className="min-w-[5rem]"
                    variant="outlined"
                    onClick={onCancel}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </Box>
          )}
          {view && (
            <Box className="rounded-lg bg-white dark:bg-dark-500 p-3">
              <div className="flex justify-between items-center">
                <div className="flex space-x-1">
                  <Button
                    className="min-w-[5rem]"
                    variant="soft"
                    color="primary"
                    onClick={onBack}
                  >
                    Back
                  </Button>
                </div>
              </div>
            </Box>
          )}
        </form>
      </div>
    </Card>
  );
};

export default LeaveFormSection;
