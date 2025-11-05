-- AlterTable
ALTER TABLE "LeaveRequest" ALTER COLUMN "LeaveSubTypeId" SET DATA TYPE BIGINT;

-- AddForeignKey
ALTER TABLE "LeaveRequest" ADD CONSTRAINT "LeaveRequest_LeaveSubTypeId_fkey" FOREIGN KEY ("LeaveSubTypeId") REFERENCES "LeaveSubType"("LeaveSubTypeID") ON DELETE SET NULL ON UPDATE CASCADE;
