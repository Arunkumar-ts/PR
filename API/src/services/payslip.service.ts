import { PrismaClient, Prisma } from "@prisma/client";
import ReturnResponse from "../models/return-response";
import PayslipRequest from "../data-contracts/request/payslip-request";
import { Injectable } from "@decorators/di";
import { Container } from "@decorators/express";
import PayslipResponse from "../data-contracts/response/payslip-response";
import { PayslipHandler } from "../utils/payslip.handler";
import { FileHandler } from "../utils/file.handler";
import { BlobServiceClient } from "@azure/storage-blob";

const prisma = new PrismaClient();
const containerName: string = process.env.AZURE_STORAGE_CONTAINER_NAME ?? "";
const folderName: string = process.env.EMPLOYEE_PAYSLIP_FOLDERNAME ?? "";
const account: string = process.env.AZURE_STORAGE_ACCOUNT_NAME ?? "";
const sas: string = process.env.AZURE_STORAGE_SAS_TOKEN ?? "";
const blobServiceClient = new BlobServiceClient(
  `https://${account}.blob.core.windows.net?${sas}`
);

@Injectable()
export class PayslipService {
  constructor(
    private payslipHandler: PayslipHandler,
    private fileHandler: FileHandler
  ) {}

  async create(data: PayslipRequest): Promise<ReturnResponse> {
    try {
      const salaryDate = new Date(data.startDate);
      salaryDate.setDate(7);
      const payMonth = salaryDate.toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      });
      const endDate = new Date(data.endDate);
      let workingDay = 0;
      for (
        let dt = new Date(salaryDate);
        dt <= endDate;
        dt.setDate(dt.getDate() + 1)
      ) {
        if (dt.getDay() !== 0) {
          workingDay++;
        }
      }

      const existingPayslip = await prisma.payslip.findMany({
        where: {
          WageMonth: payMonth,
          ...(Array.isArray(data?.employeeId) && data.employeeId.length > 0
            ? { EmployeeId: { in: data.employeeId.map(Number) } }
            : {}),
        },
        select: {
          PayslipId: true,
        },
      });

      if (existingPayslip && existingPayslip.length > 0) {
        await prisma.payslip.updateMany({
          data: {
            IsDelete: true,
          },
          where: {
            PayslipId: {
              in: existingPayslip.map((item) => item.PayslipId),
            },
          },
        });
      }

      const leaveSession = await prisma.leaveSubType.findMany();
      const leaveSessionMap = new Map(
        leaveSession.map((d) => [d.LeaveSubTypeID, d.DaysToReduced])
      );
      const holidays = await prisma.holiday.findMany({
        where: {
          IsDelete: false,
          HolidayDate: {
            gt: salaryDate,
            lt: endDate,
          },
        },
        select: {
          HolidayDate: true,
        },
      });
      const holidaysSet = new Set(
        holidays.map((h) => new Date(h.HolidayDate).toDateString())
      );

      const employees = await prisma.employee.findMany({
        where: {
          IsDelete: false,
          ...(Array.isArray(data?.employeeId) && data.employeeId.length > 0
            ? { EmployeeId: { in: data.employeeId.map(Number) } }
            : {}),
        },
        select: {
          EmployeeId: true,
          Salary: true,
          DateOfJoin: true,
        },
      });
      const leaves = await prisma.leaveRequest.findMany({
        where: {
          IsDeleted: false,
          DateOfLeave: {
            gte: new Date(data.startDate),
            lte: new Date(data.endDate),
          },
          ...(Array.isArray(data?.employeeId) && data.employeeId.length > 0
            ? { EmployeeID: { in: data.employeeId.map(Number) } }
            : {}),
        },
        select: {
          EmployeeID: true,
          LeaveTypeId: true,
          LeaveSubTypeId: true,
          DateOfLeave: true,
        },
      });

      const finalArray = employees.map((employee) => {
        const empLeaves = leaves.filter(
          (leave) => leave.EmployeeID === BigInt(employee.EmployeeId)
        );

        // Leave grouped by type (for this employee)
        const leaveTypeMap: Record<string, number> = {};

        empLeaves.forEach((leave) => {
          const subtypeId = leave.LeaveSubTypeId;
          const days = subtypeId
            ? leaveSessionMap.get(BigInt(subtypeId)) ?? 0
            : 0;
          const leaveTypeId = leave.LeaveTypeId?.toString() ?? "0";

          leaveTypeMap[leaveTypeId] =
            (leaveTypeMap[leaveTypeId] || 0) + Number(days);
        });

        return {
          employeeId: employee.EmployeeId,
          Salary: employee.Salary,
          DateOfJoin: employee.DateOfJoin,
          leaveTypeMap, 
        };
      });

      const result = finalArray.map((entry) => {
        const empId = entry.employeeId;
        const salary = Number(entry.Salary);
        const joinDate = new Date(entry.DateOfJoin);

        const leaveSummary = entry.leaveTypeMap;
        let paidLeave = 0;
        let unpaidLeave = 0;

        for (const [leaveType, count] of Object.entries(leaveSummary)) {
          if (leaveType === "3") {
            unpaidLeave += count;
          } else {
            paidLeave += count;
          }
        }

        const actualStart = joinDate > salaryDate ? joinDate : salaryDate;
        const actualDays = Array.from({
          length: (endDate.getTime() - actualStart.getTime()) / 86400000 + 1,
        }).map((_, i) => new Date(actualStart.getTime() + i * 86400000)).length;

        const actualDayswithsunday = Array.from({
          length: (endDate.getTime() - actualStart.getTime()) / 86400000 + 1,
        })
          .map((_, i) => new Date(actualStart.getTime() + i * 86400000))
          .filter((date) => date.getDay() !== 0)
          .filter((date) => !holidaysSet.has(date.toDateString())).length;

        const isFullMonth = joinDate <= salaryDate;
        const employeeWorkingDay = isFullMonth
          ? workingDay - (paidLeave + unpaidLeave)
          : actualDayswithsunday - (paidLeave + unpaidLeave);
        const proRatedSalary = isFullMonth
          ? salary
          : (salary / 30) * actualDays;
        const lopAmount = (salary / 30) * unpaidLeave;
        const netSalary = proRatedSalary - lopAmount;

        return {
          EmployeeId: empId,
          SalaryDate: salaryDate,
          WageMonth: payMonth,
          TotalLeaveTaken: paidLeave,
          LOPCount: unpaidLeave,
          BasicSalary: salary,
          LOPAmount: lopAmount,
          TotalWorkingDay: workingDay,
          EmployeeWorkingDay: employeeWorkingDay,
          GrossSalary: proRatedSalary,
          TotalDeduction: lopAmount,
          NetSalary: netSalary,
        };
      });

      const createData: Prisma.PayslipCreateManyInput[] = result.map(
        (data) => ({
          ...data,
        })
      );
      const payslip = await prisma.payslip.createMany({
        data: createData,
      });

      if (payslip && payslip.count > 0) {
        return ReturnResponse.createSuccess("Payslips generated", []);
      } else {
        return ReturnResponse.createFailure(
          "Error occur while generate payslips"
        );
      }
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Unknown error");
      return ReturnResponse.createFailure(err.message);
    } finally {
      await prisma.$disconnect();
    }
  }

  async GetAll(startDate: string): Promise<PayslipResponse[]> {
    try {
      const salaryDate = new Date(startDate);
      const payMonth = salaryDate.toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      });
      const payslips = await prisma.payslip.findMany({
        where: {
          IsDelete: false,
          WageMonth: payMonth,
        },
        include: {
          employee: {
            include: {
              designation: true,
            },
          },
        },
      });
      const payslipList: PayslipResponse[] = payslips.map((item) => ({
        payslipId: item.PayslipId,
        employeeId: Number(item.EmployeeId),
        employeeName: item.employee.EmployeeName,
        employeeCode: item.employee.EmployeeCode,
        designation: item.employee.designation.Designation,
        totalWorkingDay: Number(item.TotalWorkingDay),
        totalLeaveTaken: Number(item.TotalLeaveTaken),
        lopCount: Number(item.LOPCount),
        employeeWorkingDay: Number(item.EmployeeWorkingDay),
        basicSalary: Number(item.BasicSalary),
        lopAmount: Number(item.LOPAmount),
        grossSalary: Number(item.GrossSalary),
        totalDeduction: Number(item.TotalDeduction),
        netSalary: Number(item.NetSalary),
      }));

      return payslipList;
    } catch (error) {
      return [] as PayslipResponse[];
    } finally {
      await prisma.$disconnect();
    }
  }

  async GetPayslip(payslipId: String): Promise<ReturnResponse> {
    try {
      const containerClient =
        blobServiceClient.getContainerClient(containerName);
      const blobName = `${folderName}/${payslipId}.pdf`;
      const blobClient = containerClient.getBlobClient(`${blobName}`);
      const downloadBlockBlobResponse = await blobClient.download();
      const downloadedBuffer = await this.fileHandler.streamToBuffer(
        downloadBlockBlobResponse.readableStreamBody!
      );
      const base64String = downloadedBuffer.toString("base64");
      return ReturnResponse.createSuccess(
        "Payslip download successfully",
        base64String
      );
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Unknown error");
      return ReturnResponse.createFailure(err.message);
    } finally {
      await prisma.$disconnect();
    }
  }

  async GetExcel(requestData: PayslipRequest): Promise<ReturnResponse> {
    try {
      const salaryDate = new Date(requestData.startDate);
      const payMonth = salaryDate.toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      });
      const payslips = await prisma.payslip.findMany({
        where: {
          IsDelete: false,
          WageMonth: payMonth,
        },
        include: {
          employee: {
            include: {
              designation: true,
            },
          },
        },
      });
      const payslipList: PayslipResponse[] = payslips.map((item) => ({
        payslipId: item.PayslipId,
        employeeId: Number(item.EmployeeId),
        employeeName: item.employee.EmployeeName,
        employeeCode: item.employee.EmployeeCode,
        designation: item.employee.designation.Designation,
        totalWorkingDay: Number(item.TotalWorkingDay),
        totalLeaveTaken: Number(item.TotalLeaveTaken),
        lopCount: Number(item.LOPCount),
        employeeWorkingDay: Number(item.EmployeeWorkingDay),
        basicSalary: Number(item.BasicSalary),
        lopAmount: Number(item.LOPAmount),
        grossSalary: Number(item.GrossSalary),
        totalDeduction: Number(item.TotalDeduction),
        netSalary: Number(item.NetSalary),
      }));

      if (payslipList && payslipList.length > 0) {
        const excelfile = await this.payslipHandler.Excel(
          payMonth,
          requestData,
          payslipList
        );
        return ReturnResponse.createSuccess("Excel generated", excelfile);
      } else {
        return ReturnResponse.createFailure(`No data found for ${payMonth}`);
      }
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Unknown error");
      return ReturnResponse.createFailure(err.message);
    } finally {
      await prisma.$disconnect();
    }
  }
}

Container.provide([{ provide: PayslipService, useClass: PayslipService }]);
