import { EmployeeService } from "../services/employee.service";
import CommonResponse from '../data-contracts/response/common-response';
import {Response,Request, Params, Query, Controller, Get, Post, Delete } from '@decorators/express';
import { Response as ApiResponse } from 'express';
import { upload } from "../utils/multer.storage";
import EmployeeResponse from "../data-contracts/response/employee-response";
import PaginationRequest from "../data-contracts/request/pagination-request";
import MulterRequest from "../models/multer-request";
import { ExcelHandler } from "../utils/excel.handler";
import _ from 'lodash'
import PaginationResponse from "../data-contracts/response/pagination-response";
import ReturnResponse from "../models/return-response";
@Controller('/api/employee')
export class EmployeeController {

   constructor( private employeeService: EmployeeService,
    private excelHandler: ExcelHandler
   ) {}

    @Post('/import', [upload.single('file')])
    async Import (
     @Request() request: MulterRequest,
     @Response() response: ApiResponse): Promise<ApiResponse> {
        try {
            const fileData = request.file;

            if (!fileData) {
                return response.status(400).json({ message: "No file uploaded" });
            }
            const validExcelTypes = [
                "application/vnd.ms-excel",                     // .xls
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"  // .xlsx
            ];
            if (!fileData.mimetype || !validExcelTypes.includes(fileData.mimetype)) {
                return response.status(400).json({ message: "Invalid file type" });
            }
            
            const sheetData = await this.excelHandler.ReadData(fileData);

            if (!sheetData || sheetData.length === 0) {
                 return response.status(400).json(CommonResponse.error(400, "No data found in the uploaded file", []));
            }

            const requiredFields = ["employeeName", "personalEmail", "mobileNo", "designation", "dateOfBirth", "dateOfJoin", "salary"];
            for (const row of sheetData) {
                for (const field of requiredFields) {
                    if (!_.has(row, field) || _.get(row, field) === null || _.get(row, field) === undefined || _.get(row, field) === '') {
                        return response.status(400).json(CommonResponse.error(400, `Missing required field: ${field}`, []));
                    }
                }
            }
            const result = await this.employeeService.Import(sheetData);

            if (result.success){
                  return response.status(201).json(CommonResponse.success(201, [], result.message));
            }
            else {
                  return response.status(400).json(CommonResponse.error(400, result.message, result.data));
            }
          
        }  
        catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }

    @Get('/import/template')
    async GetTemplate(@Response() response:ApiResponse ): Promise<ApiResponse> {
            try {
                const result:ReturnResponse = await this.employeeService.GetTemplate();

                if ( !result.success ) {
                    return response.status(404).json(CommonResponse.error(404, result.message, []));
                }

                return response.status(200).json(CommonResponse.success(200, result.data, result.message));
                
            }
             catch (error ) {
                const err = error instanceof Error ? error : new Error('Unknown error');
               return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
            }
    }

    @Get('/')
    public async GetAll(@Response() response:ApiResponse,
     @Query() paginationRequest: PaginationRequest ): Promise<ApiResponse> {
            try {
            const employees: PaginationResponse<EmployeeResponse> = await this.employeeService.GetAllEmployees(paginationRequest);
    
            if (employees?.items?.length && employees.items.length > 0) {
               return response.status(200).json(CommonResponse.success(200, employees));
            } 
            else {
               return response.status(404).json(CommonResponse.error(404, 'No employees found', ['No employee records exist.']));
            }
    
            }
             catch (error ) {
                const err = error instanceof Error ? error : new Error('Unknown error');
               return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
            }
    }

    @Get('/:id')
    async GetById (@Response() response:ApiResponse,
     @Params('id') employeeId: number): Promise<ApiResponse>  {
        try {
            const employee: EmployeeResponse|null = await this.employeeService.GetById(employeeId);

        if (employee) {
            return response.status(200).json(CommonResponse.success(200, employee));
        } 
        else {
            return response.status(404).json(CommonResponse.error(404, 'No employee found', ['No employee records exist.']));
        }

        }
         catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
             return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }

    @Delete('/:id')
    async DeleteById(@Params('id') employeeId: number, @Response() response: ApiResponse): Promise<ApiResponse> {
        try {
            const result: ReturnResponse = await this.employeeService.DeleteById(employeeId);

            if (result.success) {
                return response.status(200).json(CommonResponse.success(200, null, result.message));
            } else {
                return response.status(404).json(CommonResponse.error(404, result.message, ['Employee not found. delete failed.']));
            }
        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
        }
    }
}