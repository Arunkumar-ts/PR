import {PrismaClient} from "@prisma/client";
import FilteredDesignationResponse from "../data-contracts/response/filtereddesignation-response";
import ReturnResponse from '../models/return-response'
import DesignationResponse from "../data-contracts/response/designation-response";
import CreateDesignationRequest from "../data-contracts/request/createdesignation-request";
import { Injectable } from "@decorators/di";
import { Container } from "@decorators/express";

const prisma = new PrismaClient();

@Injectable()
export class DesignationService {

    async GetDesignationById(id: number): Promise<DesignationResponse | null> {
        try {
            const designation = await prisma.designation.findUnique({
                where: {
                    DesignationId: BigInt(id),
                },
            });

            if (!designation) {
                return null;
            }

            const data: DesignationResponse = {
                designationId: Number(designation.DesignationId),
                designation: designation.Designation,
                isActive: designation.IsActive,
            };
            return data;
        } catch (error) {
            return null;
        } finally {
            await prisma.$disconnect();
        }
    };

    async GetAllDesignations(): Promise<FilteredDesignationResponse> {
        try {
            const designations = await prisma.designation.findMany({
                where: {
                    IsDeleted: false,
                },
            });

            if (!designations || designations.length === 0) {
                return {items: []};
            }

            const desingnationResponses = designations.map(designation => ({
                designationId: Number(designation.DesignationId),
                designation: designation.Designation,
                isActive: designation.IsActive,
            }));

            const holidayList: FilteredDesignationResponse = {items: desingnationResponses};
            return holidayList;
        } catch (error) {
            return {items: []};
        } finally {
            await prisma.$disconnect();
        }
    };

    async CreateDesignation(createData: CreateDesignationRequest): Promise<ReturnResponse> {
        try {
            const [existingName,] = await Promise.all([
                prisma.designation.findFirst({
                    where: {Designation: createData.designation, IsDeleted: false},
                }),
            ]);

            if (existingName) {
                return ReturnResponse.createFailure("Designation name already exists");
            }

            const newDesignation = await prisma.designation.create({
                data: {
                    Designation: createData.designation,
                    CreatedBy: 1,
                    CreatedOn: new Date(),
                },
            });

            if (!newDesignation) {
                return ReturnResponse.createFailure("Designation not saved");
            } else {
                const data: DesignationResponse = {
                    designationId: Number(newDesignation.DesignationId),
                    designation: newDesignation.Designation,
                    isActive: newDesignation.IsActive,
                };

                return ReturnResponse.createSuccess("Designation saved", data);
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        } finally {
            await prisma.$disconnect();
        }
    };

    async UpdateDesignation(id: number, createData: CreateDesignationRequest): Promise<ReturnResponse> {
        try {
            const designationId = BigInt(id);
            const [existingName,] = await Promise.all([
                prisma.designation.findFirst({
                    where: {
                        Designation: createData.designation,
                        DesignationId: {
                            not: designationId
                        },
                        IsDeleted: false
                    },
                }),
            ]);

            if (existingName) {
                return ReturnResponse.createFailure("Designation name already exists");
            }

            const newDesignation = await prisma.designation.update({
                where: {
                    DesignationId: designationId,
                },
                data: {
                    Designation: createData.designation,
                    IsActive: createData.isActive,
                    ModifiedBy: 1,
                    ModifiedOn: new Date()
                },
            });

            if (!newDesignation) {
                return ReturnResponse.createFailure("Designation not saved");
            } else {
                const data: DesignationResponse = {
                    designationId: Number(newDesignation.DesignationId),
                    designation: newDesignation.Designation,
                    isActive: newDesignation.IsActive,
                };

                return ReturnResponse.createSuccess("Designation updated", data);
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        } finally {
            await prisma.$disconnect();
        }
    };

    async DeleteDesignation(id: number): Promise<ReturnResponse> {
        try {
            const designationId = BigInt(id);
            const designationData = await prisma.designation.findUnique({
                where: {
                    DesignationId: designationId
                },
            });

            if (!designationData) {
                return ReturnResponse.createFailure(`Designation with id ${id} not found.`);
            }

            await prisma.designation.update({
                where: {
                    DesignationId: designationId,
                },
                data: {
                    IsDeleted: true
                },
            });
            return ReturnResponse.createSuccess("Designation deleted", null);
        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        } finally {
            await prisma.$disconnect();
        }
    };
}

Container.provide([
  { provide: DesignationService, useClass: DesignationService }
]);