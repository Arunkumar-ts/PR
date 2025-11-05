import { useState, useEffect } from "react";
import type { LeaveSession, LeaveType ,LeaveSubType } from "@viewmodel/leave/leavetype.viewmodel";
import type { UseLeaveDataReturn } from "@components/types/leavedatareturn";
import { getLeaveSessions } from "../services/leavesession.service";
import { getLeaveType } from "../services/leavetype.service";
import { getLeaveSubType } from "../services/leavesubtype.service";


export const useLeaveData = (): UseLeaveDataReturn => {
  const [leaveSessions, setLeaveSessions] = useState<LeaveSession[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>([]);
  const [leaveSubTypes, setLeaveSubTypes] = useState<LeaveSubType[]>([]);

  useEffect(() => {
    const fetchAllData = async () => {
      const sessions: LeaveSession[] = await getLeaveSessions();
      const types: LeaveType[] = await getLeaveType();
      const subtypes: LeaveSubType[]= await getLeaveSubType();

      setLeaveSessions(sessions);
      setLeaveTypes(types);
      setLeaveSubTypes(subtypes);
    };

    fetchAllData();
  }, []);

  const formattedLeaveSessions = [
    {
      id: 0,
      name: "Select Leave Session",
      label: "Select Leave Session",
      value: "",
    },
    ...leaveSessions.map((session) => ({
      id: session.sessionId,
      name: session.name,
      label: session.name,
      value: session.sessionId,
    })),
  ];

  const formattedLeaveTypes = [
    {
      id: 0,
      name: "Select Leave Type",
      label: "Select Leave Type",
      value: "",
    },
    ...leaveTypes.map((type) => ({
      id: type.leaveTypeId,
      name: type.leaveTypeName,
      label: type.leaveTypeName,
      value: type.leaveTypeId,
    })),
  ];

 const formattedLeaveSubTypes = [
    {
      id: 0,
      name: "Select Leave Subtype",
      label: "Select Leave Subtype",
      value: "",
    },
    ...leaveSubTypes.map((type) => ({
      id: type.leaveSubTypeId,
      name: type.leaveSubTypeName,
      label: type.leaveSubTypeName,
      value: type.leaveSubTypeId,
    })),
  ];


  return {
    leaveSessions,
    leaveTypes,
    formattedLeaveSessions,
    formattedLeaveTypes,
    formattedLeaveSubTypes,
  };
};