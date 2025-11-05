import { HolidayService } from '../services/holiday.service';
import CommonResponse from '../data-contracts/response/common-response';
import CreateHolidayRequest from '../data-contracts/request/createholiday-request';
import holidayValidation from '../validators/holiday.validator';
import { Request, Response, Params, Controller, Get, Post, Put, Delete, Body } from '@decorators/express';
import { Request as ExpressRequest, Response as ApiResponse } from 'express';
import FilteredHolidayResponse from '../data-contracts/response/filteredholiday-response';
import HolidayResponse from '../data-contracts/response/holiday-response';
import ReturnResponse from '../models/return-response';
import { parseBoolean } from '../utils/extension-methods.utils';

@Controller('/api/holiday')
export class HolidayController {

   constructor(private holidayService: HolidayService) {}
   
   @Get('/')
    public async GetAll( @Request() request: ExpressRequest,@Response() response:ApiResponse): Promise<ApiResponse> {

        try {
            const showAll: boolean = parseBoolean(request.query.showAll);
            const holidays: FilteredHolidayResponse = await this.holidayService.GetAllHolidays(showAll);

            if (holidays?.items?.length && holidays.items.length > 0) {
                return response.status(200).json(CommonResponse.success(200, holidays.items));
            } else {
                return response.status(404).json(CommonResponse.error(404, 'No holidays found', ['No holiday records exist.']));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }

    @Get('/:id')
    async GetById(@Response() response: ApiResponse, @Params('id') holidayId: number): Promise<ApiResponse> {
        try {
            const holiday: HolidayResponse | null = await this.holidayService.GetHolidayById(holidayId);

            if (holiday) {
                return response.status(200).json(CommonResponse.success(200, holiday));
            } else {
                return response.status(404).json(CommonResponse.error(404, 'No holidays found', ['No holiday records exist.']));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }

    @Post('/')
    async Create(@Body() body: CreateHolidayRequest, @Response() response: ApiResponse): Promise<ApiResponse> {
        try {
            const createData: CreateHolidayRequest = {
                holidayName: body.holidayName,
                dateOfHoliday: new Date(body.dateOfHoliday),
                isOptional: body.isOptional
            };

            const parseResult = await holidayValidation.safeParse(createData);

            if (!parseResult.success) {
                return response.status(400).json(CommonResponse.error(400, "Validation failed", parseResult.error.flatten()));
            }

            const result: ReturnResponse = await this.holidayService.CreateHoliday(createData);

            if (result.success) {
                return response.status(201).json(CommonResponse.success(201, result.data, result.message));
            } else {
                return response.status(400).json(CommonResponse.error(400, result.message, []));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }

    @Put('/:id')
    async Update(@Body() body: CreateHolidayRequest, @Params('id') holidayId: number, @Response() response: ApiResponse): Promise<ApiResponse> {
        try {
            const updateData: CreateHolidayRequest = {
                holidayName: body.holidayName,
                dateOfHoliday: new Date(body.dateOfHoliday),
                isOptional: body.isOptional
            };

            const parseResult = await holidayValidation.safeParse(updateData);

            if (!parseResult.success) {
                return response.status(400).json(CommonResponse.error(400, "Validation failed", parseResult.error.flatten()));
            }

            const result: ReturnResponse = await this.holidayService.UpdateHoliday(holidayId, updateData);

            if (result.success) {
                return response.status(200).json(CommonResponse.success(200, result.data, result.message));
            } else {
                return response.status(400).json(CommonResponse.error(400, result.message, []));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }

    @Delete('/:id')
    async DeleteById(@Response() response: ApiResponse, @Params('id') holidayId: number): Promise<ApiResponse> {
        try {
            const result: ReturnResponse = await this.holidayService.DeleteHoliday(holidayId);

            if (result.success) {
                return response.status(200).json(CommonResponse.success(200, null, result.message));
            } else {
                return response.status(400).json(CommonResponse.error(400, result.message, []));
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }
}
