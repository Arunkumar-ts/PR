import XLSX from 'xlsx'; 
import { File as MulterFile } from 'multer';
import { Container } from "@decorators/express";
import CreateEmployeeRequest from '../data-contracts/request/createemployee-request';

export class ExcelHandler {
    
  public ReadData (file: MulterFile): CreateEmployeeRequest[] {
    try {
        const workbook = XLSX.read(file.buffer, { type: "buffer" });
        const sheetNames = workbook.SheetNames;

        if (!sheetNames || sheetNames.length === 0) {
          return [] as CreateEmployeeRequest[];
        }

        const sheetName = workbook.SheetNames[0];

        if (!sheetName) {
          return [] as CreateEmployeeRequest[];
        }

        const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName],{dateNF:"YYYY-MM-DD"});
        
        if (!sheetData || sheetData.length === 0) {
            return [] as CreateEmployeeRequest[];
        }

        const employeeData:CreateEmployeeRequest[] = sheetData.map((row: any) => ({
        employeeName: row.EmployeeName,
        dateOfBirth: this.ExcelDateToJSDate(row.DateOfBirth),
        dateOfJoin: this.ExcelDateToJSDate(row.DateOfJoin),
        personalEmail: row.PersonalEmail,
        mobileNo: Number(row.MobileNo),
        salary: Number(row.Salary),
        designation: row.Designation
      }));
      return employeeData;
    } 
    catch (error) {
       return [] as CreateEmployeeRequest[];
    }
  }

  public ExcelDateToJSDate(serial: number): Date {
    return new Date(1899, 11, 30 + serial);
  }
}

Container.provide([
  { provide: ExcelHandler, useClass: ExcelHandler }
]);
