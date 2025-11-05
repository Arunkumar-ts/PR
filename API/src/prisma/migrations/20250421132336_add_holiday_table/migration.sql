-- CreateTable
CREATE TABLE "Holiday" (
    "HolidayId" BIGSERIAL NOT NULL,
    "HolidayName" VARCHAR(255) NOT NULL,
    "HolidayDate" TIMESTAMP(3) NOT NULL,
    "CreatedBy" BIGINT NOT NULL,
    "CreatedOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ModifiedBy" BIGINT,
    "ModifiedOn" TIMESTAMP(3),
    "IsDelete" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Holiday_pkey" PRIMARY KEY ("HolidayId")
);
