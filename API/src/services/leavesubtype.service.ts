import { PrismaClient } from "@prisma/client";
import LeavesubTypeResponse from "../data-contracts/response/leavesubtype-response";
import FilteredLeavesubTypeResponse from "../data-contracts/response/filteredleavesubtype-response";
import { Injectable } from "@decorators/di";
import { Container } from "@decorators/express";
const prisma = new PrismaClient();

@Injectable()
export class LeavesubTypeService {

    async GetAllLeaveSubTypes (): Promise<FilteredLeavesubTypeResponse>{
    try {
        const leaveSubTypes = await prisma.leaveSubType.findMany({
            orderBy: {
                LeaveSubTypeName: 'asc',
            },
        });
        
        if (!leaveSubTypes || leaveSubTypes.length === 0) {
            return { items: [] as LeavesubTypeResponse[] };
        }

    const leaveTypeResponses:LeavesubTypeResponse[] = leaveSubTypes.map(sub => ({
              leaveSubTypeId:Number(sub.LeaveSubTypeID),
              leaveSubTypeName:sub.LeaveSubTypeName.trim(),
              daysToReduced:Number(sub.DaysToReduced)
        }));

        const leavesubtypeList: FilteredLeavesubTypeResponse = { items: leaveTypeResponses };
        return leavesubtypeList;
    } 
    catch (error) {
         return { items: [] as LeavesubTypeResponse[] };
    } 
    finally {
        await prisma.$disconnect();
    }
    };
}

Container.provide([
  { provide: LeavesubTypeService, useClass: LeavesubTypeService }
]);