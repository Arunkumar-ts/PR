import {Response, Controller, Post,Get, Body, Params, Query } from '@decorators/express';
import { Response as ApiResponse } from 'express';
import CommonResponse from '../data-contracts/response/common-response';
import ReturnResponse from '../models/return-response';
import { PayslipService } from '../services/payslip.service';
import PayslipRequest from '../data-contracts/request/payslip-request';
import PayslipResponse from '../data-contracts/response/payslip-response';

@Controller('/api/payslip')
export  class PayslipController {

   constructor( private payslipService: PayslipService ){}

    @Post('/')
    public async GenerateForAllEmployees (@Response() response:ApiResponse,
    @Body() body: PayslipRequest ): Promise<ApiResponse> {
            try {
            const employees: ReturnResponse = await this.payslipService.create(body);
    
            if (employees.success) {
               return response.status(200).json(CommonResponse.success(200, employees));
            } 
            else {
               return response.status(400).json(CommonResponse.error(400, employees.message, []));
            }
    
            }
             catch (error ) {
                const err = error instanceof Error ? error : new Error('Unknown error');
               return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
            }
    }
  @Get('/excel')
   public async GetFullReportInExcel (@Response() response:ApiResponse,
   @Query() requestData: PayslipRequest): Promise<ApiResponse>{
      try {
          const data: ReturnResponse = await this.payslipService.GetExcel(requestData);

          if ( data.success ){
            return response.status(200).json(CommonResponse.success(200, data.data, data.message));
          }
          else{
             return response.status(404).json(CommonResponse.error(404, data.message));
          }
      }
      catch (error ) {
                const err = error instanceof Error ? error : new Error('Unknown error');
               return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
      }
   }

   @Get('/')
   public async GetAllByDate (@Response() response:ApiResponse,
   @Query('startDate') startDate: string): Promise<ApiResponse>{
      try {
          const data: PayslipResponse[] = await this.payslipService.GetAll(startDate);

          if(data && data.length > 0){
            return response.status(200).json(CommonResponse.success(200, data));
          }
          else{
             return response.status(404).json(CommonResponse.error(404, 'No record found'));
          }
      }
      catch (error ) {
                const err = error instanceof Error ? error : new Error('Unknown error');
               return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
      }
   }

   @Get('/:id')
   async GetByPayslipId (@Response() response:ApiResponse,
   @Params('id') payslipId: string ): Promise<ApiResponse> {
      try {
          const result:ReturnResponse = await this.payslipService.GetPayslip(payslipId);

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
}