-- CreateTable
CREATE TABLE "Employee" (
    "EmployeeId" BIGSERIAL NOT NULL,
    "EmployeeCode" VARCHAR(255) NOT NULL,
    "EmployeeName" VARCHAR(255) NOT NULL,
    "DateOfBirth" TIMESTAMP(3) NOT NULL,
    "DateOfJoin" TIMESTAMP(3) NOT NULL,
    "EmailId" VARCHAR(255) NOT NULL,
    "MobileNo" BIGINT NOT NULL,
    "Salary" DECIMAL(10,2) NOT NULL,
    "Designation" VARCHAR(255) NOT NULL,
    "CreatedBy" BIGINT NOT NULL,
    "CreatedOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ModifiedBy" BIGINT,
    "ModifiedOn" TIMESTAMP(3),
    "IsDelete" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("EmployeeId")
);
