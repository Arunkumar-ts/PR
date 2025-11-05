-- CreateTable
CREATE TABLE "LeaveType" (
    "LeaveTypeId" BIGSERIAL NOT NULL,
    "LeaveTypeName" VARCHAR(150) NOT NULL,
    "TotalProvided" INTEGER NOT NULL,
    "AllowedPerMonth" INTEGER NOT NULL,
    "CreatedBy" BIGINT NOT NULL,
    "CreatedOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ModifiedBy" BIGINT,
    "ModifiedOn" TIMESTAMP(3),
    "IsActive" BOOLEAN NOT NULL DEFAULT true,
    "IsDeleted" BOOLEAN NOT NULL DEFAULT false,
    "AccountYearId" BIGINT NOT NULL,

    CONSTRAINT "LeaveType_pkey" PRIMARY KEY ("LeaveTypeId")
);
