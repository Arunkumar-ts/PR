/*
  Warnings:

  - You are about to alter the column `LeaveSubTypeName` on the `LeaveSubType` table. The data in that column could be lost. The data in that column will be cast from `Char(150)` to `VarChar(100)`.

*/
-- AlterTable
ALTER TABLE "LeaveSubType" ALTER COLUMN "LeaveSubTypeName" SET DATA TYPE VARCHAR(100);

-- AlterTable
ALTER TABLE "Payslip" ALTER COLUMN "WageMonth" SET DATA TYPE VARCHAR(20),
ALTER COLUMN "PayslipStatus" SET DATA TYPE VARCHAR(100);

-- AlterTable
ALTER TABLE "Session" ALTER COLUMN "Name" SET DATA TYPE VARCHAR(100);
