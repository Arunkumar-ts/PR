import { PrismaClient, Prisma } from "@prisma/client";
import ReturnResponse from "../models/return-response";
import { Injectable } from "@decorators/di";
import { Container } from "@decorators/express";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);

const prisma = new PrismaClient();

@Injectable()
export class DataGenerateService{

 async GenerateDummyData():Promise<ReturnResponse>{
    try {

        await prisma.designation.deleteMany();
        await prisma.leaveSubType.deleteMany();
        await prisma.holiday.deleteMany();
        await prisma.leaveType.deleteMany();
        await prisma.session.deleteMany();
        await prisma.employee.deleteMany();
        await prisma.leaveRequest.deleteMany();

        const designations: Prisma.DesignationCreateInput[] = [
            { Designation: 'Project Lead', CreatedBy: 1},
            { Designation: 'Team Lead', CreatedBy: 1},
            { Designation: 'Associate', CreatedBy: 1 },
            { Designation: 'Trainee', CreatedBy: 1 },
            { Designation: 'Data Processing Executive', CreatedBy: 1 },
            { Designation: 'Operation Executive', CreatedBy: 1 },
        ];
        
        await prisma.designation.createMany({ data: designations });

        const leaveTypes: Prisma.LeaveTypeCreateInput[] = [
            { 
                LeaveTypeName: 'Casual Leave', 
                TotalProvided: 12, 
                AllowedPerMonth: 1, 
                CreatedBy: 1, 
                AccountYearId: 1 
            },
            { 
                LeaveTypeName: 'Sick Leave', 
                TotalProvided: 3, 
                AllowedPerMonth: 0, 
                CreatedBy: 1, 
                AccountYearId: 1 
            },
            { 
                LeaveTypeName: 'Unpaid Leave', 
                TotalProvided: 0, 
                AllowedPerMonth: 0, 
                CreatedBy: 1, 
                AccountYearId: 1 
            },
            { 
                LeaveTypeName: 'Selective Holiday', 
                TotalProvided: 2, 
                AllowedPerMonth: 0, 
                CreatedBy: 1, 
                AccountYearId: 1 
            }
        ];

        await prisma.leaveType.createMany({ data: leaveTypes });

        const holidays: Prisma.HolidayCreateInput[] = [
            { HolidayName: 'Tamil New Year', HolidayDate: dayjs.utc('2025-04-14').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'Labour Day', HolidayDate:  dayjs.utc('2025-05-01').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'Local Holiday (Alagar Festival)', HolidayDate:  dayjs.utc('2025-05-12').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'Independence Day', HolidayDate: dayjs.utc('2025-08-15').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'Vinayakar Chathurthi', HolidayDate: dayjs.utc('2025-08-27').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'Aayudha / Saraswathi Pooja', HolidayDate: dayjs.utc('2025-10-01').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'Diwali Holiday', HolidayDate: dayjs.utc('2025-10-20').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'Diwali Holiday', HolidayDate: dayjs.utc('2025-10-21').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'X-Mas', HolidayDate: dayjs.utc('2025-12-25').toDate(), CreatedBy: 1, IsOptional: true },
            { HolidayName: 'English New Year', HolidayDate: dayjs.utc('2026-01-01').toDate(), CreatedBy: 1, IsOptional: true },
            { HolidayName: 'Pongal Holiday', HolidayDate: dayjs.utc('2026-01-14').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'Pongal Holiday', HolidayDate: dayjs.utc('2026-01-15').toDate(), CreatedBy: 1, IsOptional: false },
            { HolidayName: 'Republic Day', HolidayDate: dayjs.utc('2026-01-26').toDate(), CreatedBy: 1, IsOptional: true },
            { HolidayName: 'Eid Mubarak', HolidayDate: dayjs.utc('2026-03-21').toDate(), CreatedBy: 1, IsOptional: true },  
        ];

        await prisma.holiday.createMany({ data: holidays });

        const leaveSubTypes: Prisma.LeaveSubTypeCreateManyInput[] =[
            { LeaveSubTypeName: 'Full day', DaysToReduced: 1 },
            { LeaveSubTypeName: 'Half day', DaysToReduced: 0.5 }
        ]

        await prisma.leaveSubType.createMany({ data: leaveSubTypes });
        
        const sessionData: Prisma.SessionCreateManyInput[] = [
            { Name: 'Morning' },
            { Name: 'Afternoon' }
        ]

        await prisma.session.createMany({data:sessionData})

        const employeeData: Prisma.EmployeeCreateManyInput[] = [
            {
                EmployeeCode:'MIT-001',
                EmployeeName:'Suriyaprakash M',
                DateOfBirth: dayjs.utc('1997-05-20').toDate(),
                DateOfJoin:dayjs.utc('2023-05-01').toDate(),
                PersonalEmail:'suriyaprakash.mohan@ufours.com',
                MobileNo:8344997832,
                Salary:30000,
                DesignationId:1,
                CreatedBy:1
            },
            {
                EmployeeCode:'MIT-002',
                EmployeeName:'Senbagadivya S',
                DateOfBirth: dayjs.utc('2000-11-24').toDate(),
                DateOfJoin:dayjs.utc('2021-03-01').toDate(),
                PersonalEmail:'senbagadivya.shanmugavadivel@ufours.com',
                MobileNo: 9078214356,
                Salary: 40000,
                DesignationId: 2,
                CreatedBy: 1
            },
            {
                EmployeeCode:'MIT-003',
                EmployeeName:'Nivetha G',
                DateOfBirth: dayjs.utc('1998-05-10').toDate(),
                DateOfJoin:dayjs.utc('2022-03-02').toDate(),
                PersonalEmail:'nivetha.ganeshan@ufours.com',
                MobileNo: 8967452146,
                Salary: 45000,
                DesignationId: 3,
                CreatedBy: 1
            },
             {
                EmployeeCode:'MIT-004',
                EmployeeName:'Balamurugan M',
                DateOfBirth: dayjs.utc('1980-11-20').toDate(),
                DateOfJoin:dayjs.utc('2015-03-15').toDate(),
                PersonalEmail:'bala@gmail.com',
                MobileNo: 8967452147,
                Salary: 80000,
                DesignationId: 1,
                CreatedBy: 1
            },
             {
                EmployeeCode:'MIT-005',
                EmployeeName:'Sankar M',
                DateOfBirth: dayjs.utc('1978-12-29').toDate(),
                DateOfJoin:dayjs.utc('2012-10-10').toDate(),
                PersonalEmail:'sankar@gmail.com',
                MobileNo: 8967214356,
                Salary: 90000,
                DesignationId: 1,
                CreatedBy: 1
            },
            {
                EmployeeCode:'MIT-006',
                EmployeeName:'Mullaikodi S',
                DateOfBirth: dayjs.utc('1998-04-03').toDate(),
                DateOfJoin:dayjs.utc('2022-04-01').toDate(),
                PersonalEmail:'mullai@gmail.com',
                MobileNo: 9078213456,
                Salary: 35000,
                DesignationId: 6,
                CreatedBy: 1
            },
            {
                EmployeeCode:'MIT-007',
                EmployeeName:'Prabhakaran S',
                DateOfBirth: dayjs.utc('1987-05-10').toDate(),
                DateOfJoin:dayjs.utc('2016-09-03').toDate(),
                PersonalEmail:'prabhakaran@gmail.com',
                MobileNo: 6354678921,
                Salary: 65000,
                DesignationId: 6,
                CreatedBy: 1
            },
            {
                EmployeeCode:'MIT-008',
                EmployeeName:'Praveenkumar V',
                DateOfBirth: dayjs.utc('2001-08-03').toDate(),
                DateOfJoin:dayjs.utc('2022-01-01').toDate(),
                PersonalEmail:'praveen@gmail.com',
                MobileNo: 8967452123,
                Salary: 20000,
                DesignationId: 5,
                CreatedBy: 1
            },
            {
                EmployeeCode:'MIT-009',
                EmployeeName:'Sundarapandi G',
                DateOfBirth: dayjs.utc('1998-07-20').toDate(),
                DateOfJoin:dayjs.utc('2023-04-20').toDate(),
                PersonalEmail:'sundar@gmail.com',
                MobileNo: 9021783276,
                Salary: 40000,
                DesignationId: 5,
                CreatedBy: 1
            },
              {
                EmployeeCode:'MIT-010',
                EmployeeName:'Sathish S',
                DateOfBirth: dayjs.utc('1990-05-12').toDate(),
                DateOfJoin:dayjs.utc('2016-04-20').toDate(),
                PersonalEmail:'sathish@gmail.com',
                MobileNo: 9078215467,
                Salary: 40000,
                DesignationId: 6,
                CreatedBy: 1
            }
        ]

        await prisma.employee.createMany({ data: employeeData })

        const leaveRequestData: Prisma.LeaveRequestCreateManyInput[] = [
            {
                EmployeeID: 1,
                LeaveTypeId: 1,
                LeaveSubTypeId: 1,
                DateOfLeave: dayjs.utc().toDate(),
                LeaveSessionId: undefined,
                Notes: 'Going to visit my home town',
                CreatedBy: 1
            },
            {
                EmployeeID: 1,
                LeaveTypeId: 2,
                LeaveSubTypeId: 1,
                DateOfLeave: dayjs.utc().subtract(1, 'month').date(2).toDate(),
                LeaveSessionId: undefined,
                Notes: 'Suffering from fever',
                CreatedBy: 1
            },
            {
                EmployeeID: 1,
                LeaveTypeId: 3,
                LeaveSubTypeId: 1,
                DateOfLeave: dayjs.utc().subtract(2, 'month').date(5).toDate(),
                LeaveSessionId: undefined,
                Notes: 'Going to attend a family function',
                CreatedBy: 1
            },
             {
                EmployeeID: 2,
                LeaveTypeId: 1,
                LeaveSubTypeId: 1,
                DateOfLeave: dayjs.utc().date(10).toDate(),
                LeaveSessionId: undefined,
                Notes: 'Going to palani murugan temple',
                CreatedBy: 1
            },
            {
                EmployeeID: 1,
                LeaveTypeId: 2,
                LeaveSubTypeId: 1,
                DateOfLeave: dayjs.utc().subtract(1, 'month').date(5).toDate(),
                LeaveSessionId: undefined,
                Notes: 'Due to health issues',
                CreatedBy: 1
            },
            {
                EmployeeID: 2,
                LeaveTypeId: 3,
                LeaveSubTypeId: 1,
                DateOfLeave: dayjs.utc().subtract(2, 'month').date(20).toDate(),
                LeaveSessionId: undefined,
                Notes: 'Going to friend marriage',
                CreatedBy: 1
            },
             {
                EmployeeID: 3,
                LeaveTypeId: 1,
                LeaveSubTypeId: 1,
                DateOfLeave: dayjs.utc().subtract(1, 'month').date(4).toDate(),
                LeaveSessionId: undefined,
                Notes: 'Going to kerala for vacation',
                CreatedBy: 1
            },
            {
                EmployeeID: 3,
                LeaveTypeId: 1,
                LeaveSubTypeId: 1,
                DateOfLeave: dayjs.utc().subtract(1, 'month').date(5).toDate(),
                LeaveSessionId: undefined,
                Notes: 'Going to kerala for vacation',
                CreatedBy: 1
            },
            {
                EmployeeID: 3,
                LeaveTypeId: 3,
                LeaveSubTypeId: 1,
                DateOfLeave: dayjs.utc().subtract(2, 'month').date(20).toDate(),
                LeaveSessionId: undefined,
                Notes: 'Going to college alumni meet',
                CreatedBy: 1
            },
        ];
        await prisma.leaveRequest.createMany({ data: leaveRequestData });

        const result = {
            designationsCreated: designations.length,
            leaveTypesCreated: leaveTypes.length,
            holidaysCreated: holidays.length,
            leaveSubTypesCreated: leaveSubTypes.length,
            sessionCreated:sessionData.length,
            employeesCreated: employeeData.length,
            leaveRequestsCreated: leaveRequestData.length
        };
        return ReturnResponse.createSuccess('Data generated successfully!', result);
    } 
    catch (error) {
        const err = error instanceof Error ? error : new Error('Unknown error');
        return ReturnResponse.createFailure(err.message);
    } 
    finally {
        await prisma.$disconnect();
    }
 }

}

Container.provide([
  { provide: DataGenerateService, useClass: DataGenerateService }
]);