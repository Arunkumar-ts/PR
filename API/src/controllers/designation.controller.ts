import {Response, Params, Controller, Get, Post, Put, Delete, Body} from '@decorators/express';
import {Response as ApiResponse} from 'express';
import CommonResponse from '../data-contracts/response/common-response';
import ReturnResponse from '../models/return-response';
import CreateDesignationRequest from '../data-contracts/request/createdesignation-request';
import DesignationResponse from '../data-contracts/response/designation-response';
import FilteredDesignationResponse from '../data-contracts/response/filtereddesignation-response';
import {DesignationService} from '../services/designation.service';
import designationValidation from '../validators/designation.validator';

@Controller('/api/designation')
export class DesignationController {

    constructor( private designationService: DesignationService ) {}
    
    @Get('/')
    async GetAll(@Response() response: ApiResponse): Promise<ApiResponse> {
        try {
            const designations: FilteredDesignationResponse = await this.designationService.GetAllDesignations();

            if (designations?.items?.length && designations.items.length > 0) {
                return response.status(200).json(CommonResponse.success(200, designations.items));
            } else {
                return response.status(404).json(CommonResponse.error(404, 'No designations found', ['No designation records exist.']));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, {stack: err.stack}));
        }
    }

    @Get('/:id')
    async GetById(@Response() response: ApiResponse,
                  @Params('id') designationId: number): Promise<ApiResponse> {
        try {
            const designation: DesignationResponse | null = await this.designationService.GetDesignationById(designationId);

            if (designation) {
                return response.status(200).json(CommonResponse.success(200, designation));
            } else {
                return response.status(404).json(CommonResponse.error(404, 'No designation found', ['No designation records exist.']));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, {stack: err.stack}));
        }
    }

    @Post('/')
    async Create(@Body() body: CreateDesignationRequest,
                 @Response() response: ApiResponse): Promise<ApiResponse> {
        try {
            const createData: CreateDesignationRequest = {
                designation: body.designation,
                isActive: true
            }
            const parseResult = await designationValidation.safeParse(createData);

            if (!parseResult.success) {
                return response.status(400).json(CommonResponse.error(400, "Validation failed", parseResult.error.flatten()));
            }

            const result: ReturnResponse = await this.designationService.CreateDesignation(createData);

            if (result.success) {
                return response.status(201).json(CommonResponse.success(201, result.data, result.message));
            } else {
                return response.status(400).json(CommonResponse.error(400, result.message, []));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, {stack: err.stack}));
        }
    }

    @Put('/:id')
    async Update(@Body() body: CreateDesignationRequest,
                 @Params('id') designationId: number,
                 @Response() response: ApiResponse): Promise<ApiResponse> {
        try {
            const updateData: CreateDesignationRequest = {
                designation: body.designation,
                isActive: body.isActive
            }
            const parseResult = await designationValidation.safeParse(updateData);

            if (!parseResult.success) {
                return response.status(400).json(CommonResponse.error(400, "Validation failed", parseResult.error.flatten()));
            }

            const result: ReturnResponse = await this.designationService.UpdateDesignation(designationId, updateData);

            if (result.success) {
                return response.status(200).json(CommonResponse.success(200, result.data, result.message));
            } else {
                return response.status(400).json(CommonResponse.error(400, result.message, []));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, {stack: err.stack}));
        }
    }

    @Delete('/:id')
    async DeleteById(@Response() response: ApiResponse,
                     @Params('id') designationId: number): Promise<ApiResponse> {
        try {
            const result: ReturnResponse = await this.designationService.DeleteDesignation(designationId);

            if (result.success) {
                return response.status(200).json(CommonResponse.success(200, null, result.message));
            } else {
                return response.status(400).json(CommonResponse.error(400, result.message, []));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, {stack: err.stack}));
        }
    }
}