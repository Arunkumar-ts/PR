
import type { LeaveForm }  from "@viewmodel/requests/leaveform.request.viewmodel"
//import type {LeaveFormViewModal} from "@viewmodel/leave/leaveentry.viewmodel"

export interface Leaveform {
  leaveForm: LeaveForm;
  setLeaveForm: React.Dispatch<React.SetStateAction<LeaveForm>>;
  formattedLeaveTypes: any[];
  formattedLeaveSubTypes: any[];
  formattedLeaveSessions: any[];
  onSaveSuccess?: () => void;
}