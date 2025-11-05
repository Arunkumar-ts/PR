 export interface EmployeeViewModel {
      employeeId: number;
      employeeName: string;
      employeeCode: string;
      avatar?: ImageData | null;
      isOnline: boolean;
      designation: string;
      mobileNo: number;
      personalEmail: string;
      dateofJoin: Date;
}