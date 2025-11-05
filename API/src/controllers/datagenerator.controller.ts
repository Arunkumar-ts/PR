import { DataGenerateService } from "../services/datagenerate.service";
import ReturnResponse from "../models/return-response";
import { Response as ApiResponse } from 'express';
import CommonResponse from '../data-contracts/response/common-response';
import {Response, Controller, Post} from '@decorators/express';
import { AllowDummyDataRoutesMiddleware } from "../middlewares/allowdummydata.routes.middleware";

@Controller('/api/datagenerator',[AllowDummyDataRoutesMiddleware])
export class DataGeneratorController {
  
    constructor( private datagenerateService: DataGenerateService ) {}
    
    @Post('/generate-dummy-data')
    async GenerateData(@Response() response:ApiResponse):Promise<ApiResponse>{
       try {
            const result:ReturnResponse = await this.datagenerateService.GenerateDummyData();
            return response.status(200).json(CommonResponse.success(200, null, result.message));
        }
       catch(error) {
         const err = error instanceof Error ? error : new Error('Unknown error');
         return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));    
       }
    }
}