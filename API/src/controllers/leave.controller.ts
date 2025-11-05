import { LeaveService } from "../services/leave.service";
import CommonResponse from "../data-contracts/response/common-response";
import CreateLeaveRequest from "../data-contracts/request/createleave-request";
import leaveRequestValidation from "../validators/leaverequest.validator";
import { Request, Response, Params, Controller, Get, Post, Put, Delete, Body } from '@decorators/express';
import { Request as ExpressRequest, Response as ApiResponse } from 'express';
import ReturnResponse from "../models/return-response";
import { parseBoolean } from '../utils/extension-methods.utils';
@Controller("/api/leave")
export class LeaveController {
  constructor( private leaveRequestService: LeaveService ) {}

  @Get("/recentleaves")
  public async GetRecentLeaves(@Request() request: ExpressRequest, @Response() response: ApiResponse): Promise<ApiResponse> {
    try {
      const { showAll } = request.query;
      const parsedShowAll: boolean = parseBoolean(showAll);
      const result = await this.leaveRequestService.getRecentLeaves(parsedShowAll);
      return response.status(200).json(CommonResponse.success(200, result));
    } 
    catch (error) {
      console.error("Error in getRecentLeaves:", error);
      return response.status(500).json({ success: false, message: "Internal Server Error" });
    }
  }

  @Get("/employee/recentleaves")
  public async GetEmployeeRecentLeaves(@Request() request: ExpressRequest, @Response() response: ApiResponse): Promise<ApiResponse> {
    try {
      const { employeeID } = request.query;

      if (typeof employeeID !== "string" || isNaN(Number(employeeID))) {
        return response.status(400).json({ message: "Valid employeeID is required" });
      }

      const parsedEmployeeID = parseInt(employeeID, 10);
      const result = await this.leaveRequestService.getEmployeeRecentLeaves(parsedEmployeeID);
      return response.status(200).json(CommonResponse.success(200, result));
    } 
    catch (error) {
      console.error("Error in getRecentLeaves:", error);
      return response.status(500).json({ success: false, message: "Internal Server Error" });
    }
  }

  @Get("/:id")
  public async GetById (@Params("id") id: number,
  @Response() response: ApiResponse): Promise<ApiResponse> {
    try {
      const leave = await this.leaveRequestService.getById(id);

      if (leave) {
        return response.status(200).json(CommonResponse.success(200, leave));
      } 
      else {
        return response.status(404).json(CommonResponse.error(404, "Leave request not found", [`Leave request with id ${id} not found.`]));
      }

    } 
    catch (error) {
      const err = error instanceof Error ? error : new Error("Unknown error");
      return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
    }
  }

  @Get("/")
  public async getAll(@Response() response: ApiResponse): Promise<ApiResponse> {
    try {
      const leaves = await this.leaveRequestService.getAll();

      if (leaves.items.length > 0) {
        return response.status(200).json(CommonResponse.success(200, leaves));
      } else {
        return response.status(404).json(CommonResponse.error(404, "No leave requests found", ["No leave request records exist."]));
      }
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Unknown error");
      return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
    }
  }

  @Post("/")
  public async Create (@Body() body: CreateLeaveRequest,
    @Response() response: ApiResponse): Promise<ApiResponse> {
    try {

      const parseResult = await leaveRequestValidation.safeParseAsync(body);

      if (!parseResult.success) {
        return response.status(400).json(CommonResponse.error(400, "Validation failed", parseResult.error.flatten()));
      }

      const result: ReturnResponse = await this.leaveRequestService.create(body);

      if (result.success) {
        return response.status(201).json(CommonResponse.success(201, result.data, result.message));
      } 
      else {
        return response.status(400).json(CommonResponse.error(400, result.message, []));
      }

    } 
    catch (error) {
      const err = error instanceof Error ? error : new Error("Unknown error");
      return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
    }
  }

  @Put("/:id")
  public async Update (@Params("id") id: string,
   @Body() body: CreateLeaveRequest, 
   @Response() response: ApiResponse): Promise<ApiResponse> {
    try {
      const leaveRequestId = parseInt(id, 10);
      const parseResult = await leaveRequestValidation.safeParseAsync(body);

      if (!parseResult.success) {
        return response.status(400).json(CommonResponse.error(400, "Validation failed", parseResult.error.flatten()));
      }

      const result: ReturnResponse = await this.leaveRequestService.update(leaveRequestId, body);

      if (result.success) {
        return response.status(200).json(CommonResponse.success(200, result.data, result.message));
      } 
      else {
        return response.status(400).json(CommonResponse.error(400, result.message, []));
      }
      
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Unknown error");
      return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
    }
  }

  @Delete("/:id")
  public async Delete (@Params("id") idParam: string,
   @Response() response: ApiResponse): Promise<ApiResponse> {
    try {
      const id = parseInt(idParam, 10);

      if (isNaN(id)) {
        return response.status(400).json(CommonResponse.error(400, "Invalid leave request ID", []));
      }

      const result: ReturnResponse = await this.leaveRequestService.delete(id);

      if (result.success) {
        return response.status(200).json(CommonResponse.success(200, null, result.message));
      }
      else {
        return response.status(400).json(CommonResponse.error(400, result.message, []));
      }

    }
     catch (error) {
      const err = error instanceof Error ? error : new Error("Unknown error");
      return response.status(500).json(CommonResponse.error(500, err.message, { stack: err.stack }));
    }
  }
}
