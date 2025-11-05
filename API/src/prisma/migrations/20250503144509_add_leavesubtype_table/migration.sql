-- CreateTable
CREATE TABLE "LeaveSubType" (
    "LeaveSubTypeID" BIGSERIAL NOT NULL,
    "LeaveSubTypeName" CHAR(150) NOT NULL,
    "DaysToReduced" INTEGER NOT NULL,
    "CreatedBy" BIGINT NOT NULL DEFAULT 1,
    "CreatedOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ModifiedBy" BIGINT,
    "ModifiedOn" TIMESTAMP(3),
    "IsActive" BOOLEAN NOT NULL DEFAULT true,
    "IsDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "LeaveSubType_pkey" PRIMARY KEY ("LeaveSubTypeID")
);
