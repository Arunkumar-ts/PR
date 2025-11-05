import CreateEmployeeRequest from "../request/createemployee-request";

export interface EmployeeFailureResponse extends CreateEmployeeRequest{
   message:string
}