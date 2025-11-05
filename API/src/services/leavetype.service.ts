import {PrismaClient} from "@prisma/client";
import ReturnResponse from "../models/return-response";
import LeaveTypeResponse from "../data-contracts/response/leavetype-response";
import FilteredLeavetypeResponse from "../data-contracts/response/filteredleavetype-response";
import CreateLeaveTypeRequest from "../data-contracts/request/createleavetype-request";
import { Injectable } from "@decorators/di";
import { Container } from "@decorators/express";

const prisma = new PrismaClient();

@Injectable()
export class LeavetypeService {

    async GetLeaveTypeById(id: number): Promise<LeaveTypeResponse | null> {
        try {
            const leaveType = await prisma.leaveType.findUnique({
                where: {
                    LeaveTypeId: BigInt(id),
                },
            });

            if (!leaveType) {
                return null;
            }

            const data: LeaveTypeResponse = {
                leaveTypeId: Number(leaveType.LeaveTypeId),
                leaveTypeName: leaveType.LeaveTypeName,
                totalProvided: leaveType.TotalProvided,
                allowedPerMonth: leaveType.AllowedPerMonth,
                isActive: leaveType.IsActive,
            };
            return data;
        } catch (error) {
            return null;
        } finally {
            await prisma.$disconnect();
        }
    };

    async GetAllLeavetypes(): Promise<FilteredLeavetypeResponse> {
        try {
            const leaveTypes = await prisma.leaveType.findMany({
                where: {
                    IsDeleted: false,
                },
            });

            if (!leaveTypes || leaveTypes.length === 0) {
                return {items: []};
            }

            const leaveTypeResponses = leaveTypes.map(leaveType => ({
                leaveTypeId: Number(leaveType.LeaveTypeId),
                leaveTypeName: leaveType.LeaveTypeName,
                totalProvided: leaveType.TotalProvided,
                allowedPerMonth: leaveType.AllowedPerMonth,
                isActive: leaveType.IsActive,
            }));

            const leaveTypeList: FilteredLeavetypeResponse = {items: leaveTypeResponses};
            return leaveTypeList;
        } catch (error) {
            return {items: []};
        } finally {
            await prisma.$disconnect();
        }
    };

    async CreateLeavetype(createData: CreateLeaveTypeRequest): Promise<ReturnResponse> {
        try {
            const [existingName,] = await Promise.all([
                prisma.leaveType.findFirst({
                    where: {LeaveTypeName: createData.leaveTypeName, IsDeleted: false},
                }),
            ]);

            if (existingName) {
                return ReturnResponse.createFailure("Leave type name already exists");
            }

            const newLeavetype = await prisma.leaveType.create({
                data: {
                    LeaveTypeName: createData.leaveTypeName,
                    TotalProvided: createData.totalProvided,
                    AllowedPerMonth: createData.allowedPerMonth,
                    IsActive: true,
                    CreatedBy: BigInt(1),
                    CreatedOn: new Date(),
                    AccountYearId: 1,
                },
            });

            if (!newLeavetype) {
                return ReturnResponse.createFailure("Leave type not saved");
            } else {
                const data: LeaveTypeResponse = {
                    leaveTypeId: Number(newLeavetype.LeaveTypeId),
                    leaveTypeName: newLeavetype.LeaveTypeName,
                    totalProvided: newLeavetype.TotalProvided,
                    allowedPerMonth: newLeavetype.AllowedPerMonth,
                    isActive: newLeavetype.IsActive,
                };

                return ReturnResponse.createSuccess("Leave type created successfully", data);
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        } finally {
            await prisma.$disconnect();
        }
    };

    async UpdateLeavetype(id: number, createData: CreateLeaveTypeRequest): Promise<ReturnResponse> {
        try {
            const leavetypeId = BigInt(id);
            const [existingLeaveType, existingName] = await Promise.all([
                prisma.leaveType.findUnique({
                    where: {
                        LeaveTypeId: leavetypeId,
                    },
                }),
                prisma.leaveType.findFirst({
                    where: {
                        LeaveTypeName: createData.leaveTypeName,
                        LeaveTypeId: {
                            not: leavetypeId,
                        },
                        IsDeleted: false,
                    },
                }),
            ]);

            if (!existingLeaveType || existingLeaveType.IsDeleted) {
                return ReturnResponse.createFailure(`Leave type with id ${id} not found.`);
            }

            if (existingName) {
                return ReturnResponse.createFailure("Leave type name already exists");
            }

            const leaveType = await prisma.leaveType.update({
                where: {
                    LeaveTypeId: leavetypeId,
                },
                data: {
                    LeaveTypeName: createData.leaveTypeName,
                    TotalProvided: createData.totalProvided,
                    AllowedPerMonth: createData.allowedPerMonth,
                    IsActive: createData.isActive,
                    ModifiedBy: BigInt(1),
                    ModifiedOn: new Date(),
                },
            });

            if (!leaveType) {
                return ReturnResponse.createFailure("Leave type not updated");
            } else {
                const data: LeaveTypeResponse = {
                    leaveTypeId: Number(leaveType.LeaveTypeId),
                    leaveTypeName: leaveType.LeaveTypeName,
                    totalProvided: leaveType.TotalProvided,
                    allowedPerMonth: leaveType.AllowedPerMonth,
                    isActive: leaveType.IsActive,
                };

                return ReturnResponse.createSuccess("Leave type updated successfully", data);
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        } finally {
            await prisma.$disconnect();
        }
    };

    async DeleteLeavetype(id: number): Promise<ReturnResponse> {
        try {
            const leavetypeId = BigInt(id);
            const LeavetypeData = await prisma.leaveType.findUnique({
                where: {
                    LeaveTypeId: leavetypeId
                },
            });

            if (!LeavetypeData) {
                return ReturnResponse.createFailure(`Leave type with id ${id} not found.`);
            }

            await prisma.leaveType.update({
                where: {
                    LeaveTypeId: leavetypeId,
                },
                data: {
                    IsDeleted: true
                },
            });
            return ReturnResponse.createSuccess("Leave type deleted successfully", null);
        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        } finally {
            await prisma.$disconnect();
        }
    };
}

Container.provide([
  { provide: LeavetypeService, useClass: LeavetypeService }
]);