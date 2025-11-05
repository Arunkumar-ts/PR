export default interface PayslipResponse {
    payslipId:          String;
    employeeId:         Number;
    employeeName:       String;
    employeeCode:       String;
    designation:        String;
    totalWorkingDay:    Number;
    totalLeaveTaken:    Number; 
    lopCount:           Number;
    employeeWorkingDay: Number;
    basicSalary:        Number;
    lopAmount:          Number;
    grossSalary:        Number;
    totalDeduction:     Number;
    netSalary:          Number;
}