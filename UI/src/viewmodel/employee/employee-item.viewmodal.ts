export type EmployeeItemViewModal = {
  employeeId:     number;
  employeeCode:   string;
  employeeName:   string;
  dateofJoin:     Date;
  personalEmail:  string;
  mobileNo:       number;
  designation:    string;
  avatar:         ImageData | null;
  isOnline?:      boolean;
  onDelete:       (uid: number) => void;
};
