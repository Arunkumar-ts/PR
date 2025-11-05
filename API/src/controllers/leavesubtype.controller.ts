import { LeavesubTypeService } from "../services/leavesubtype.service";
import {Response, Controller, Get } from '@decorators/express';
import { Response as ApiResponse } from 'express';
import FilteredLeavesubTypeResponse from "../data-contracts/response/filteredleavesubtype-response";
import CommonResponse from "../data-contracts/response/common-response";

@Controller('/api/leavesubtype')
export class LeavesubTypeController {

    constructor( private leavesubtypeService: LeavesubTypeService ) {}

    @Get('/')
    public async GetAll(@Response() response: ApiResponse): Promise<ApiResponse> {
        try {
            const leavesubtypes: FilteredLeavesubTypeResponse = await this.leavesubtypeService.GetAllLeaveSubTypes();

        if (leavesubtypes?.items?.length && leavesubtypes.items.length > 0) {
           return response.status(200).json(CommonResponse.success(200, leavesubtypes.items));
        } 
        else {
           return response.status(404).json(CommonResponse.error(404, 'No leave sub types found', ['No leave sub types records exist.']));
        }

        }
         catch (error ) {
            const err = error instanceof Error ? error : new Error('Unknown error');
           return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }
}