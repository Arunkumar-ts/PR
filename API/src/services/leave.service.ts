import { PrismaClient } from "@prisma/client";
import ReturnResponse from "../models/return-response";
import LeaveResponse from "../data-contracts/response/leave-response";
import CreateLeaveRequest from "../data-contracts/request/createleave-request";
import { LeaveTakenSummary } from "../models/leavetaken.response";
import { LeaveWithType } from '../types/leave.types';
import FilteredLeaveResponse from "../data-contracts/response/filteredleave-response";
import { Injectable } from "@decorators/di";
import { Container } from "@decorators/express";
import { LeaveHandler } from "../utils/leave.handler";
import LeaveListResponse from "../data-contracts/response/leavelist-response";
@Injectable()
export class LeaveService {

  constructor(private leaveHandler: LeaveHandler ){}
  public prisma = new PrismaClient();

  async getById (id: number): Promise<LeaveResponse | null> {
    try {
      const leaveRequest = await this.prisma.leaveRequest.findFirst({
        where: { LeaveRequestID: Number(id) }
      });

      if (!leaveRequest) return null;

      return {
        leaveRequestID: Number(leaveRequest.LeaveRequestID),
        employeeID: Number(leaveRequest.EmployeeID),
        dateOfLeave: leaveRequest.DateOfLeave,
        leaveTypeID: Number(leaveRequest.LeaveTypeId),
        leaveSubTypeID: Number(leaveRequest.LeaveSubTypeId),
        notes: leaveRequest.Notes,
        leaveSessionID: leaveRequest.LeaveSessionId ? Number(leaveRequest.LeaveSessionId) : undefined,
      };
    }
    catch {
      return null;
    } 
    finally {
      await this.prisma.$disconnect();
    }
  }

  async getAll(): Promise<FilteredLeaveResponse> {
    try {
      const leaveRequests = await this.prisma.leaveRequest.findMany({
        where: { IsDeleted: false },
        orderBy: { LeaveRequestID: 'desc' },
        include: {
          Employee: {
            include:{
              designation:{
                select:{
                  Designation: true
                }
              }
            }
          },
          LeaveType: true,
          LeaveSubType: true,
          Session: true,
        },
      });
      
      if (!leaveRequests.length) {
        return { items: [] };
      }

      const items = leaveRequests.map(leaverequestresponse => ({
        leaveRequestID: Number(leaverequestresponse.LeaveRequestID),
        employeeCode:leaverequestresponse.Employee.EmployeeCode,
        employeeName: leaverequestresponse.Employee.EmployeeName,
        dateOfLeave: leaverequestresponse.DateOfLeave,
        leaveTypeName: leaverequestresponse.LeaveType.LeaveTypeName, 
        leaveSubTypeName: leaverequestresponse.LeaveSubType.LeaveSubTypeName,
        notes: leaverequestresponse.Notes,
        createdOn:leaverequestresponse.CreatedOn,
        leaveSessionName: leaverequestresponse.Session?.Name, 
        designation:leaverequestresponse.Employee.designation.Designation,
        daysToReduced:Number(leaverequestresponse.LeaveSubType.DaysToReduced)
      }));

      return { items };
    }
     catch {
      return { items: [] };
    }
     finally {
      await this.prisma.$disconnect();
    }
  }

  async getEmployeeRecentLeaves( employeeID: number ): 
  Promise<{ recentLeaves: LeaveListResponse[]; leaveTaken: LeaveTakenSummary }> {
      try {
        const leaves: LeaveListResponse[] = await this.getRecentLeaves(true, employeeID);
        const recentLeaves  = leaves.slice(0, 10);
      
        const leaveTaken = leaves.reduce<Record<string, number>>((leavecount, leave) => {
          const typeName = leave.leaveTypeName.toLowerCase();
          if (!typeName) return leavecount;
        
          const daysReduced = leave.daysToReduced ?? 0;
          leavecount[typeName] = (leavecount[typeName] ?? 0) + Number(daysReduced);
          return leavecount;
        }, {});
        return { recentLeaves, leaveTaken };
      } 
      catch (error) {
        return { recentLeaves: [], leaveTaken: {} };
      } 
      finally {
        await this.prisma.$disconnect();
      }
  }

  async getRecentLeaves( showAll: boolean = false, employeeID: number = 0): 
  Promise<LeaveListResponse[]> {
      try {
          const leaves: LeaveWithType[] = await this.prisma.leaveRequest.findMany({
            where: { 
              IsDeleted: false,
               ...employeeID !== 0 ? { EmployeeID: employeeID }:{}
            },
            orderBy: { DateOfLeave: 'desc' },
            include: {
              LeaveType: true,
              LeaveSubType: true,
              Employee: {
                include:{
                  designation:{
                    select:{
                      Designation: true
                    }
                  }
                }
              },
              Session: true,
            },
            take: showAll ? undefined : 4,
          });
      
          const recentLeaves:LeaveListResponse[] = leaves.map((leave) => ({
            leaveRequestID: Number(leave.LeaveRequestID),
            employeeName: leave.Employee.EmployeeName,
            employeeCode:leave.Employee.EmployeeCode,
            dateOfLeave: leave.DateOfLeave,
            leaveTypeName: leave.LeaveType.LeaveTypeName,
            leaveSubTypeName: leave.LeaveSubType.LeaveSubTypeName,
            notes: leave.Notes,
            createdOn:leave.CreatedOn,
            leaveSessionName: leave.Session?.Name,
            designation: leave.Employee.designation.Designation,
            daysToReduced:Number(leave.LeaveSubType.DaysToReduced)
          }));
          return  recentLeaves;
      } 
      catch (error) {
          return [];
      }
      finally {
          await this.prisma.$disconnect();
      }
  }

  async create (data: CreateLeaveRequest): Promise<ReturnResponse> {
    try {
      const validationResponse = await this.leaveHandler.validate(0, data);

      if ( validationResponse.success ) {
        const newLeave = await this.prisma.leaveRequest.create({
          data: {
            EmployeeID: data.employeeID,
            DateOfLeave: new Date(data.dateOfLeave),
            LeaveTypeId: data.leaveTypeID,
            LeaveSubTypeId: data.leaveSubTypeID,
            Notes: data.notes,
            CreatedBy: 1,
            LeaveSessionId: data.leaveSessionID,
          },
        });

        if ( newLeave ) {
          return ReturnResponse.createSuccess('Leave request successfully created.', []);
        }
        else {
          return ReturnResponse.createFailure('Failed to create leave request.');
        }

      }
      else {
        return ReturnResponse.createFailure(validationResponse.message);
      }

    } 
    catch (error) {
      const err = error instanceof Error ? error : new Error('Unknown error');
      return ReturnResponse.createFailure(err.message);
    }
    finally {
      await this.prisma.$disconnect();
    }
  }

  async update (id: number, data: CreateLeaveRequest): Promise<ReturnResponse> {
    try {

       const validationResponse = await this.leaveHandler.validate(id, data);

        if ( validationResponse.success ){
          const updateData = await this.prisma.leaveRequest.update({
            where: { LeaveRequestID: id },
            data: {
              EmployeeID: data.employeeID,
              DateOfLeave: new Date(data.dateOfLeave),
              LeaveTypeId: data.leaveTypeID,
              LeaveSubTypeId: data.leaveSubTypeID,
              Notes: data.notes,
              ModifiedBy: 1,
              ModifiedOn: new Date(),
              LeaveSessionId: data.leaveSessionID ?? undefined,
            },
          });

          if ( updateData ){
            return ReturnResponse.createSuccess('Leave request successfully updated.', []);
          }
          else {
            return ReturnResponse.createFailure('Failed to update leave request.');
          }
         
        }
        else  {
          return ReturnResponse.createFailure(validationResponse.message, []);
        }

    }
    catch (error) {
      const err = error instanceof Error ? error : new Error('Unknown error');
      return ReturnResponse.createFailure(err.message);
    } 
    finally {
      await this.prisma.$disconnect();
    }
  }

  async delete (id: number): Promise<ReturnResponse> {
    try {
      const leave = await this.prisma.leaveRequest.findUnique({
        where: { LeaveRequestID: id },
      });

      if (!leave) {
        return ReturnResponse.createFailure(`Leave request not found. delete failed.`);
      }

      await this.prisma.leaveRequest.update({
        where: { LeaveRequestID: id },
        data: { IsDeleted: true },
      });

      return ReturnResponse.createSuccess('Leave request successfully deleted.', null);
    }
     catch (error) {
      const err = error instanceof Error ? error : new Error('Unknown error');
      return ReturnResponse.createFailure(err.message);
    }
    finally {
      await this.prisma.$disconnect();
    }
  }
}

Container.provide([
  { provide: LeaveService, useClass: LeaveService }
]);
