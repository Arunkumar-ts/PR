-- CreateTable
CREATE TABLE "Payslip" (
    "PayslipId" UUID NOT NULL,
    "EmployeeId" BIGINT NOT NULL,
    "SalaryDate" TIMESTAMP(3) NOT NULL,
    "WageMonth" CHAR(20) NOT NULL,
    "TotalWorkingDay" INTEGER NOT NULL,
    "TotalLeaveTaken" DECIMAL(10,2) NOT NULL,
    "LOPCount" DECIMAL(10,2) NOT NULL,
    "EmployeeWorkingDay" DECIMAL(10,2) NOT NULL,
    "BasicSalary" DECIMAL(10,2) NOT NULL,
    "LOPAmount" DECIMAL(10,2) NOT NULL,
    "GrossSalary" DECIMAL(10,2) NOT NULL,
    "TotalDeduction" DECIMAL(10,2) NOT NULL,
    "NetSalary" DECIMAL(10,2) NOT NULL,
    "PayslipStatus" CHAR(100) NOT NULL DEFAULT 'Pending',
    "CreatedOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "IsDelete" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Payslip_pkey" PRIMARY KEY ("PayslipId")
);

-- AddForeignKey
ALTER TABLE "Payslip" ADD CONSTRAINT "Payslip_EmployeeId_fkey" FOREIGN KEY ("EmployeeId") REFERENCES "Employee"("EmployeeId") ON DELETE RESTRICT ON UPDATE CASCADE;
