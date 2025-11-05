import { PrismaClient } from "@prisma/client";
import LeaveSessionResponse from "../data-contracts/response/leavesession-response";
import FilteredLeaveSessionResponse from "../data-contracts/response/filteredleavesession-response";
import { Injectable } from "@decorators/di";
import { Container } from "@decorators/express";
const prisma = new PrismaClient();

@Injectable()
export class LeaveSessionService {

    async GetAllLeaveSessions (): Promise<FilteredLeaveSessionResponse>{
    try {
        const leaveSession = await prisma.session.findMany();
        
        if (!leaveSession || leaveSession.length === 0) {
            return { items: [] as LeaveSessionResponse[] };
        }

    const leaveSessions: LeaveSessionResponse[] = leaveSession.map(session => ({
        sessionId: Number(session.SessionId),
        name: session.Name.trim()
    }));

        const leaveSessionList: FilteredLeaveSessionResponse = { items: leaveSessions };
        return leaveSessionList;
    } 
    catch (error) {
         return { items: [] as LeaveSessionResponse[] };
    } 
    finally {
        await prisma.$disconnect();
    }
    };
}

Container.provide([
  { provide: LeaveSessionService, useClass: LeaveSessionService }
]);