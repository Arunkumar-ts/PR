import {Response, Params, Controller, Get, Post, Put, Delete, Body } from '@decorators/express';
import { Response as ApiResponse} from 'express';
import { LeavetypeService } from '../services/leavetype.service';
import leavetypeValidation from '../validators/leavetype.validator';
import CommonResponse from '../data-contracts/response/common-response';
import ReturnResponse from '../models/return-response';
import CreateLeaveTypeRequest from '../data-contracts/request/createleavetype-request';
import LeaveTypeResponse from '../data-contracts/response/leavetype-response';
import FilteredLeavetypeResponse from '../data-contracts/response/filteredleavetype-response';

@Controller('/api/leavetype')
export class LeavetypeController{

    constructor( private leavetypeService: LeavetypeService ) {}

    @Get('/')
    async GetAll (@Response() response:ApiResponse): Promise<ApiResponse> {
        try {
            const leavetypes:FilteredLeavetypeResponse = await this.leavetypeService.GetAllLeavetypes();

        if (leavetypes?.items?.length && leavetypes.items.length > 0) {
           return response.status(200).json(CommonResponse.success(200, leavetypes.items));
        } 
        else {
           return response.status(404).json(CommonResponse.error(404, 'No leave types found', ['No leave type records exist.']));
        }

        }
         catch (error ) {
            const err = error instanceof Error ? error : new Error('Unknown error');
           return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }

    @Get('/:id')
    async GetById (@Response() response:ApiResponse,
     @Params('id') leavetypeId: number): Promise<ApiResponse>  {
        try {
            const leavetype:LeaveTypeResponse|null = await this.leavetypeService.GetLeaveTypeById(leavetypeId);

        if (leavetype) {
            return response.status(200).json(CommonResponse.success(200, leavetype));
        } 
        else {
            return response.status(404).json(CommonResponse.error(404, 'No leave type found', ['Leave type with the given ID does not exist.']));
        }

        }
         catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
             return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }

    @Post('/')
    async Create (@Body() body: CreateLeaveTypeRequest,
     @Response() response: ApiResponse): Promise<ApiResponse>  {
        try {
            const createData:CreateLeaveTypeRequest={
               leaveTypeName:body.leaveTypeName,
               allowedPerMonth:body.allowedPerMonth,
               totalProvided:body.totalProvided,
               isActive:true
            }
        const parseResult = await leavetypeValidation.safeParse(createData);
          
        if (!parseResult.success) {
           return response.status(400).json(CommonResponse.error(400, "Validation failed",  parseResult.error.flatten()));
        }

         const result:ReturnResponse = await this.leavetypeService.CreateLeavetype(createData);

        if (result.success) {
            return response.status(201).json(CommonResponse.success(201, result.data, result.message));    
        }
        else {
            return response.status(400).json(CommonResponse.error(400, result.message, []));
        }

        } 
        catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
           return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }

    @Put('/:id')
    async Update (@Body() body: CreateLeaveTypeRequest,
         @Params('id') leavetypeId: number,
         @Response() response: ApiResponse): Promise<ApiResponse>  {
            try {
                 const updateData:CreateLeaveTypeRequest={
                    leaveTypeName:body.leaveTypeName,
                    allowedPerMonth:body.allowedPerMonth,
                    totalProvided:body.totalProvided,
                    isActive:body.isActive
                }
             const parseResult = await leavetypeValidation.safeParse(updateData);
              
            if (!parseResult.success) {
               return response.status(400).json(CommonResponse.error(400, "Validation failed",  parseResult.error.flatten()));
            }
    
             const result:ReturnResponse = await this.leavetypeService.UpdateLeavetype(leavetypeId,updateData);
    
            if (result.success) {
                return response.status(200).json(CommonResponse.success(200, result.data, result.message));    
            }
            else {
                return response.status(400).json(CommonResponse.error(400, result.message, []));
            }
    
            } 
            catch (error) {
                const err = error instanceof Error ? error : new Error('Unknown error');
               return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
            }
    }

    @Delete('/:id')
    async DeleteById (@Response() response:ApiResponse,
     @Params('id') leavetypeId: number): Promise<ApiResponse>  {
        try {
        const result:ReturnResponse = await this.leavetypeService.DeleteLeavetype(leavetypeId);

        if (result.success) {
            return response.status(200).json(CommonResponse.success(200, null, result.message));    
        }
        else {
            return response.status(400).json(CommonResponse.error(400, result.message, []));
        }

        }
         catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
             return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }
}