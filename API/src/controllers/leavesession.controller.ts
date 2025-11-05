import {Response, Controller, Get } from '@decorators/express';
import { Response as ApiResponse } from 'express';
import { LeaveSessionService } from '../services/leavesession.service';
import FilteredLeaveSessionResponse from '../data-contracts/response/filteredleavesession-response';
import CommonResponse from '../data-contracts/response/common-response';

@Controller('/api/leavesession')
export class LeaveSessionController {

    constructor( private leaveSessionService: LeaveSessionService ) {}
    
    @Get('/')
    public async GetAll(@Response() response: ApiResponse): Promise<ApiResponse> {
        try {
            const leaveSessions: FilteredLeaveSessionResponse = await this.leaveSessionService.GetAllLeaveSessions();

        if (leaveSessions?.items?.length && leaveSessions.items.length > 0) {
           return response.status(200).json(CommonResponse.success(200, leaveSessions.items));
        } 
        else {
           return response.status(404).json(CommonResponse.error(404, 'No leave sessions found', ['No leave session records exist.']));
        }

        }
         catch (error ) {
            const err = error instanceof Error ? error : new Error('Unknown error');
           return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }
}