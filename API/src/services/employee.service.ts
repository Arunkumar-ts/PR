import { PrismaClient, Prisma } from "@prisma/client";
import ReturnResponse from "../models/return-response";
import CreateEmployeeRequest from "../data-contracts/request/createemployee-request";
import EmployeeResponse from "../data-contracts/response/employee-response";
import { Injectable } from "@decorators/di";
import { Container } from "@decorators/express";
import PaginationRequest from "../data-contracts/request/pagination-request";
import { EmployeeFailureResponse } from "../data-contracts/response/employeefailure-response";
import PaginationResponse from "../data-contracts/response/pagination-response";
import { BlobServiceClient } from '@azure/storage-blob';
import { FileHandler } from "../utils/file.handler";

const prisma = new PrismaClient();
const containerName: string = process.env.AZURE_STORAGE_CONTAINER_NAME ?? "";
const templateName: string = process.env.EMPLOYEE_IMPORT_TEMPLATE_FILENAME ?? "";
const account:string = process.env.AZURE_STORAGE_ACCOUNT_NAME ?? "";
const sas:string = process.env.AZURE_STORAGE_SAS_TOKEN ?? "";
const blobServiceClient = new BlobServiceClient(`https://${account}.blob.core.windows.net?${sas}`);
@Injectable()
export class EmployeeService {

    constructor(private fileHandler: FileHandler){ }
    
    async Import(sheetData: CreateEmployeeRequest[]): Promise<ReturnResponse> {
        try {
            let count: number = 0;
            const designationIds = await prisma.designation.findMany({
            where: {
                IsDeleted: false
            },
            select: {
                Designation: true,
                DesignationId: true,
            },
            });
    
            const designationMap = new Map(
                designationIds.map(d => [d.Designation, d.DesignationId])
            );

            const lastEmployee = await prisma.employee.findFirst({
                orderBy:{
                    EmployeeId:'desc'
                },
                select:{
                    EmployeeCode:true
                }
            })

            if ( lastEmployee && lastEmployee.EmployeeCode ){
                  count = Number(lastEmployee.EmployeeCode.replace('MIT-',''));
            }

            const existingEmployees = await prisma.employee.findMany({
                where: {
                    OR: sheetData.map(e => ({
                        EmployeeName: e.employeeName,
                        PersonalEmail: e.personalEmail,
                        MobileNo: e.mobileNo,
                        IsDelete: false,
                    })),
                },
                select: {
                    EmployeeName: true,
                    PersonalEmail: true,
                    MobileNo: true,
                }
            });

             const invalidDesignationData: EmployeeFailureResponse[] = sheetData
                .filter(a => !designationMap.has(a.designation))
                .map((a) => {
                    return {
                       ...a,
                        message: "Invalid designation provided.",
                    };
                });

            const duplicateNameData: EmployeeFailureResponse[] = sheetData
                .filter(a => existingEmployees.some(e =>
                    e.EmployeeName.toLowerCase().includes(a.employeeName.toLowerCase())
                ))
                .map((a) => ({
                   ...a,
                    message: "Employee with similar name already exists.",
                }));

            const invalidData = [...duplicateNameData, ...invalidDesignationData];
            const filteredEmployeeData: Prisma.EmployeeCreateManyInput[] = sheetData
                .filter(a => !invalidData.some(e =>
                    e.employeeName.toLowerCase().includes(a.employeeName.toLowerCase())
                ))
                .map((data,index) => ({
                EmployeeCode:'MIT-'+(count + index + 1).toString().padStart(3,'0'),
                EmployeeName: data.employeeName,
                DateOfBirth: data.dateOfBirth,
                DateOfJoin: data.dateOfJoin,
                PersonalEmail: data.personalEmail,
                MobileNo: Number(data.mobileNo),
                Salary: Number(data.salary),
                DesignationId:Number(designationMap.get(data.designation)),
                CreatedBy: 1,
                }));;

            if (filteredEmployeeData.length === 0) {
                return ReturnResponse.createFailure("Employee(s) import failed", invalidData);
            }

            await prisma.employee.createMany({
                data: filteredEmployeeData,
            });

            return ReturnResponse.createSuccess("Employee(s) successfully imported", invalidData);
        }
         catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        }
         finally {
            await prisma.$disconnect();
        }
        
    }

    async GetAllEmployees (paginationRequest:PaginationRequest):Promise<PaginationResponse<EmployeeResponse>> {
        try {

            const { pageIndex, pageSize, searchString } = paginationRequest as PaginationRequest;
            const designationIds = await prisma.designation.findMany({
                 where: {
                     IsDeleted: false
                 },
                 select: {
                     Designation: true,
                     DesignationId: true,
                 },
            });
    
            const designationMap = new Map(
                designationIds.map(d => [d.DesignationId, d.Designation])
            );
            const whereClause: any = {
                IsDelete: false,
            };

            if (searchString && searchString.trim() !== "") {
                whereClause.OR = [
                    { EmployeeName: { contains: searchString, mode: "insensitive" } },
                    { PersonalEmail: { contains: searchString, mode: "insensitive" } }
                ];
            }

            const skip = (pageIndex - 1) * pageSize;
            const limit = Number(pageSize) || 10;
            const employees = await prisma.employee.findMany({
                where: whereClause,
                skip: skip,
                take: limit,
                orderBy: { EmployeeId: "desc" },
            });
            const total = await prisma.employee.count({ where: whereClause });
    
            if (!employees || employees.length === 0) {
                return { items: [], totalCount: 0 };
            }
    
            const employeeResponses:EmployeeResponse[] = employees.map(employee => ({
                employeeId: Number(employee.EmployeeId),
                employeeCode: employee.EmployeeCode,
                employeeName: employee.EmployeeName,
                dateOfBirth: employee.DateOfBirth,
                dateofJoin: employee.DateOfJoin,
                personalEmail: employee.PersonalEmail,
                mobileNo: Number(employee.MobileNo),
                designation:designationMap.get(employee.DesignationId)?.toString() || "",
                salary: Number(employee.Salary),
              
            }));
    
            const employeeList: PaginationResponse<EmployeeResponse> = { items: employeeResponses, totalCount:total };
            return employeeList;
        } 
        catch (error) {
             return { items: [], totalCount: 0 };
        } 
        finally {
            await prisma.$disconnect();
        }
    };

    async GetById (id:number): Promise<EmployeeResponse | null> {
        try {
            const employee = await prisma.employee.findUnique({
                where: {
                    EmployeeId: id,
                },
            });
    
            if (!employee) {
                return null;
            }
    
            const data: EmployeeResponse = {       
                employeeId: Number(employee.EmployeeId),
                employeeCode: employee.EmployeeCode,
                employeeName: employee.EmployeeName,
                dateOfBirth: employee.DateOfBirth,
                dateofJoin: employee.DateOfJoin,
                personalEmail: employee.PersonalEmail,
                mobileNo: Number(employee.MobileNo),
                designation: employee.DesignationId ? employee.DesignationId.toString() : "",
                salary: Number(employee.Salary),
            };
            return data;
        } 
        catch (error) {
            return null;
        } 
        finally {
            await prisma.$disconnect();
        }
    };

    async GetTemplate(): Promise<ReturnResponse> {
        try {

         const containerClient = blobServiceClient.getContainerClient(containerName);
         // Currently we have read access only. So validations are comment
         // To do : In future we include validation

        //  const containerExists = await containerClient.exists();

        //  if (!containerExists) {
        //    return ReturnResponse.createFailure(`Container '${containerName}' does not exist.`);
        //  }

         const blobClient = containerClient.getBlobClient(`${templateName}`);
        //  const blobExists = await blobClient.exists();

        //  if (!blobExists) {
        //    return ReturnResponse.createFailure(`Template '${templateName}' not found in folder '${folderName}'.`);
        //  }

         const downloadBlockBlobResponse = await blobClient.download();
         const downloadedBuffer = await this.fileHandler.streamToBuffer(downloadBlockBlobResponse.readableStreamBody!);
         const base64String = downloadedBuffer.toString('base64');
         return ReturnResponse.createSuccess("Template download successfully", base64String);
       }
        catch (error) {
             const err = error instanceof Error ? error : new Error('Unknown error');
           return ReturnResponse.createFailure(`Download failed: ${err.message}`);
        } 
    };

    async DeleteById(employeeId: number): Promise<ReturnResponse> {
    try {
      const employee = await prisma.employee.findUnique({
        where: { EmployeeId: employeeId },
      });

      if (!employee || employee.IsDelete) {
        return ReturnResponse.createFailure(
          "Employee not found. delete failed."
        );
      }
      // Check if leave records exist
      const leaveExists = await prisma.leaveRequest.findFirst({
        where: {
          EmployeeID: employeeId,
          IsDeleted: false, // Optional: if using soft delete
        },
        select: { LeaveRequestID: true }, // Only fetch ID for existence check
      });

      if (leaveExists) {
        return ReturnResponse.createFailure(
          "Cannot proceed with deletion. Leave entry exists for this employee."
        );
      }

      // Check if payslip records exist
      const payslipExists = await prisma.payslip.findFirst({
        where: {
          EmployeeId: employeeId,
          IsDelete: false,
        },
        select: { PayslipId: true },
      });

      if (payslipExists) {
        return ReturnResponse.createFailure(
          "Cannot proceed with deletion: Payslip history exists for this employee."
        );
      }

      await prisma.employee.update({
        where: { EmployeeId: employeeId },
        data: {
          IsDelete: true,
          ModifiedOn: new Date(),
          ModifiedBy: 1,
        },
      });

      return ReturnResponse.createSuccess("Employee successfully deleted");
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Unknown error");
      return ReturnResponse.createFailure(`Delete failed: ${err.message}`);
    } finally {
      await prisma.$disconnect();
    }
  }

}

Container.provide([
  { provide: EmployeeService, useClass: EmployeeService }
]);