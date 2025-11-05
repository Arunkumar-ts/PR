/*
  Warnings:

  - Made the column `LeaveTypeId` on table `LeaveRequest` required. This step will fail if there are existing NULL values in that column.
  - Made the column `LeaveSubTypeId` on table `LeaveRequest` required. This step will fail if there are existing NULL values in that column.
  - Made the column `Notes` on table `LeaveRequest` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "LeaveRequest" DROP CONSTRAINT "LeaveRequest_LeaveSubTypeId_fkey";

-- DropForeignKey
ALTER TABLE "LeaveRequest" DROP CONSTRAINT "LeaveRequest_LeaveTypeId_fkey";

-- AlterTable
ALTER TABLE "LeaveRequest" ALTER COLUMN "LeaveTypeId" SET NOT NULL,
ALTER COLUMN "LeaveSubTypeId" SET NOT NULL,
ALTER COLUMN "Notes" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "LeaveRequest" ADD CONSTRAINT "LeaveRequest_LeaveTypeId_fkey" FOREIGN KEY ("LeaveTypeId") REFERENCES "LeaveType"("LeaveTypeId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaveRequest" ADD CONSTRAINT "LeaveRequest_LeaveSubTypeId_fkey" FOREIGN KEY ("LeaveSubTypeId") REFERENCES "LeaveSubType"("LeaveSubTypeID") ON DELETE RESTRICT ON UPDATE CASCADE;
