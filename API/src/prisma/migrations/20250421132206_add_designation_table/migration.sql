-- CreateTable
CREATE TABLE "Designation" (
    "DesignationId" BIGSERIAL NOT NULL,
    "Designation" VARCHAR(100) NOT NULL,
    "CreatedBy" BIGINT NOT NULL,
    "CreatedOn" TIMESTAMP(3) NOT NULL,
    "ModifiedBy" BIGINT,
    "ModifiedOn" TIMESTAMP(3),
    "IsActive" BOOLEAN NOT NULL DEFAULT true,
    "IsDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Designation_pkey" PRIMARY KEY ("DesignationId")
);
