import {PrismaClient} from "@prisma/client";
import FilteredHolidayResponse from "../data-contracts/response/filteredholiday-response";
import ReturnResponse from '../models/return-response'
import CreateHolidayRequest from "../data-contracts/request/createholiday-request";
import HolidayResponse from "../data-contracts/response/holiday-response";
import { Injectable } from "@decorators/di";
import { Container } from "@decorators/express";

const prisma = new PrismaClient();

@Injectable()
export class HolidayService {

    async GetHolidayById(id: number): Promise<HolidayResponse | null> {
        try {
            const holiday = await prisma.holiday.findUnique({
                where: {
                    HolidayId: BigInt(id),
                },
            });

            if (!holiday) {
                return null;
            }

            const data: HolidayResponse = {
                holidayId: Number(holiday.HolidayId),
                holidayName: holiday.HolidayName,
                dateOfHoliday: holiday.HolidayDate,
                isOptional: holiday.IsOptional
            };
            return data;
        } catch (error) {
            return null;
        } finally {
            await prisma.$disconnect();
        }
    };

    async GetAllHolidays( showAll: boolean = false ): Promise<FilteredHolidayResponse> {
        try {
          const today = new Date();
          const holidays = await prisma.holiday.findMany({
            where: {
              IsDelete: false,
                ...( showAll ? {} : { HolidayDate: { gte: today } })
            },
            orderBy: {
              HolidayDate: "asc",
            },
            take: showAll ? undefined : 5,
          });
      
          if (!holidays || holidays.length === 0) {
            return {items: []};
          }
      
          const holidayResponses = holidays.map((holiday) => ({
            holidayId: Number(holiday.HolidayId),
            holidayName: holiday.HolidayName,
            dateOfHoliday: holiday.HolidayDate,
            isOptional: holiday.IsOptional,
          }));
      
          const holidayList: FilteredHolidayResponse = { items: holidayResponses };
          return holidayList;
        } catch (error) {
          return { items: [] };
        } finally {
          await prisma.$disconnect();
        }
    }

    async CreateHoliday (holidayData: CreateHolidayRequest): Promise<ReturnResponse>{
    try {
        const [existingName, existingDate] = await Promise.all([
            prisma.holiday.findFirst({
                where: { HolidayName: holidayData.holidayName, IsDelete: false },
            }),
            prisma.holiday.findFirst({
                where: { HolidayDate: holidayData.dateOfHoliday, IsDelete: false },
            }),
        ]);

            if (existingName) {
                return ReturnResponse.createFailure("Holiday name already exists");
            }

            if (existingDate) {
                return ReturnResponse.createFailure("Holiday date already exists");
            }

            const newHoliday = await prisma.holiday.create({
                data: {
                    HolidayName: holidayData.holidayName,
                    HolidayDate: holidayData.dateOfHoliday,
                    IsOptional: holidayData.isOptional,
                    CreatedBy: 1,
                },
            });

            if (!newHoliday) {
                return ReturnResponse.createFailure("Holiday not saved");
            } else {
                const data: HolidayResponse = {
                    holidayId: Number(newHoliday.HolidayId),
                    holidayName: newHoliday.HolidayName,
                    dateOfHoliday: newHoliday.HolidayDate,
                    isOptional: newHoliday.IsOptional
                };

                return ReturnResponse.createSuccess("Holiday saved", data);
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        } finally {
            await prisma.$disconnect();
        }
    };

    async UpdateHoliday(id: number, holidayData: CreateHolidayRequest): Promise<ReturnResponse> {
        try {
            const holidayId = BigInt(id);
            const [existingName, existingDate] = await Promise.all([
                prisma.holiday.findFirst({
                    where: {
                        HolidayName: holidayData.holidayName,
                        HolidayId: {
                            not: holidayId,
                        },
                        IsDelete: false
                    },
                }),
                prisma.holiday.findFirst({
                    where: {
                        HolidayDate: holidayData.dateOfHoliday,
                        HolidayId: {
                            not: holidayId,
                        },
                        IsDelete: false
                    },
                }),
            ]);

            if (existingName) {
                return ReturnResponse.createFailure("Holiday name already exists");
            }

            if (existingDate) {
                return ReturnResponse.createFailure("Holiday date already exists");
            }

            const newHoliday = await prisma.holiday.update({
                where: {
                    HolidayId: holidayId,
                },
                data: {
                    HolidayName: holidayData.holidayName,
                    HolidayDate: holidayData.dateOfHoliday,
                    IsOptional: holidayData.isOptional,
                    ModifiedBy: 1,
                    ModifiedOn: new Date(),
                },
            });

            if (!newHoliday) {
                return ReturnResponse.createFailure("Holiday not updated");
            } else {
                const data: HolidayResponse = {
                    holidayId: Number(newHoliday.HolidayId),
                    holidayName: newHoliday.HolidayName,
                    dateOfHoliday: newHoliday.HolidayDate,
                    isOptional: newHoliday.IsOptional
                };
                return ReturnResponse.createSuccess("Holiday updated", data);
            }

        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        } finally {
            await prisma.$disconnect();
        }
    };

    async DeleteHoliday(id: number): Promise<ReturnResponse> {
        try {
            const holidayId = BigInt(id);
            const holidayData = await prisma.holiday.findUnique({
                where: {
                    HolidayId: holidayId
                },
            });

            if (!holidayData) {
                return ReturnResponse.createFailure(`Holiday with id ${id} not found.`);
            }

            await prisma.holiday.update({
                where: {
                    HolidayId: holidayId,
                },
                data: {
                    IsDelete: true
                },
            });
            return ReturnResponse.createSuccess("Holiday deleted", null);
        } catch (error) {
            const err = error instanceof Error ? error : new Error('Unknown error');
            return ReturnResponse.createFailure(err.message);
        } finally {
            await prisma.$disconnect();
        }
    };

}

Container.provide([
  { provide: HolidayService, useClass: HolidayService }
]);