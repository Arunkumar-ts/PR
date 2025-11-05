import { Container } from "@decorators/express";
import CreateLeaveRequest from "../data-contracts/request/createleave-request";
import ReturnResponse from "../models/return-response";
import { PrismaClient } from "@prisma/client";
export class LeaveHandler {

    public prisma = new PrismaClient();

    async validate ( id: number, data: CreateLeaveRequest): Promise<ReturnResponse> {
        try {
             const dayCount : number = (new Date(data.dateOfLeave)).getMonth() + 1;

            if (data.leaveTypeID) {
                 const exists = await this.prisma.leaveType.findUnique({
                     where: { LeaveTypeId: data.leaveTypeID },
                });

                if (!exists) {
                    return ReturnResponse.createFailure('Invalid Leave type provided.');
                }
            }
    
            const [existingHoliday, existingLeave, isSunday] = await Promise.all([
                this.prisma.holiday.findFirst({
                    where: { HolidayDate: new Date(data.dateOfLeave), IsDelete: false },
                }),
                this.prisma.leaveRequest.findFirst({
                    where: { 
                        EmployeeID: data.employeeID,
                        DateOfLeave: new Date(data.dateOfLeave),
                        IsDeleted: false,
                        ...(id !== 0 ? { LeaveRequestID: { not: id } } : {})
                    },
                }),
                new Date(data.dateOfLeave).getDay() === 0
            ]);

            if (existingHoliday) {
                 return ReturnResponse.createFailure("Leave cannot be applied on a holiday");
            }

            if (existingLeave) {
                return ReturnResponse.createFailure("Leave request already applied for this date");
            }

            if (isSunday) {
                return ReturnResponse.createFailure("Leave cannot be applied on a sunday");
            }

        
            const leaveSubType = await this.prisma.leaveSubType.findFirst({
                 where:{
                    LeaveSubTypeID:data.leaveSubTypeID,
                },
                select:{
                    DaysToReduced:true
                }
            })

            if ( data.leaveTypeID === 1 ) {

                const casualLeaveTaken = await this.prisma.leaveRequest.findMany({
                  where: {
                    EmployeeID: data.employeeID,
                    IsDeleted: false,
                    LeaveTypeId: 1, //Casual leave
                     ...(id !== 0 ? { LeaveRequestID: { not: id } } : {})
                  },
                  include: {
                    LeaveSubType: true
                  }
                })
                const totalCasualLeaveTaken = casualLeaveTaken.reduce((total, leave) => {
                  const daysReduced = leave.LeaveSubType?.DaysToReduced ?? 0;
                  return total + Number(daysReduced);
                }, 0);

                if ( totalCasualLeaveTaken + Number(leaveSubType?.DaysToReduced ?? 0) > dayCount) {
                  return ReturnResponse.createFailure("Allowed Casual leave limit for this month reached.");
                }

            }

            if ( data.leaveTypeID === 2) {
                const sickLeaveTaken = await this.prisma.leaveRequest.findMany({
                    where:{
                      EmployeeID: data.employeeID,
                      IsDeleted: false,
                      LeaveTypeId: 2, //Sick leave
                       ...(id !== 0 ? { LeaveRequestID: { not: id } } : {})
                    },
                    include:{
                      LeaveSubType: true
                    }
                })
                const periodUsage = [0, 0, 0];
                for (const leave of sickLeaveTaken) {
                    const date = new Date(leave.DateOfLeave);
                    const month = date.getMonth() + 1;
                    const period = month <= 4 ? 1 : month <= 8 ? 2 : 3;
                    const days = Number(leave.LeaveSubType?.DaysToReduced ?? 0);
                    periodUsage[period - 1] += days;
                }
                 const requestedDate = new Date(data.dateOfLeave);
                 const requestedPeriod = requestedDate.getMonth() + 1 <= 4 ? 1 : requestedDate.getMonth() + 1 <= 8 ? 2 : 3;
                 const requestedDays = Number(leaveSubType?.DaysToReduced); // 0.5 or 1
                 const totalUsed = periodUsage.reduce((sum, val) => sum + val, 0);

                 if (totalUsed + requestedDays > 3) {
                    return ReturnResponse.createFailure('Allowed Sick leave limit for this month reached.');
                 }
             
                 let maxForThisPeriod = 1;
                if (requestedPeriod === 2) {
                  if (periodUsage[0] < 1) maxForThisPeriod += 1 - periodUsage[0];
                }

                if (requestedPeriod === 3) {
                  if (periodUsage[0] < 1) maxForThisPeriod += 1 - periodUsage[0];
                  if (periodUsage[1] < 1) maxForThisPeriod += 1 - periodUsage[1];
                }


                if (periodUsage[requestedPeriod - 1] + requestedDays > maxForThisPeriod) {
                   return ReturnResponse.createFailure(`You can only take up to ${maxForThisPeriod} day(s) in this period (including carry-forward). Already used: ${periodUsage[requestedPeriod - 1]}`);
                }
            }

            return ReturnResponse.createSuccess("Leave request is valid");
        }
        catch(error){
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        }
    }
}

Container.provide([
  { provide: LeaveHandler, useClass: LeaveHandler }
]);