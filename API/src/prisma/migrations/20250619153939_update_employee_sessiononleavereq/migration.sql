-- AlterTable
ALTER TABLE "LeaveRequest" ALTER COLUMN "EmployeeID" SET DATA TYPE BIGINT,
ALTER COLUMN "LeaveSessionId" SET DATA TYPE BIGINT;

-- AddForeignKey
ALTER TABLE "LeaveRequest" ADD CONSTRAINT "LeaveRequest_EmployeeID_fkey" FOREIGN KEY ("EmployeeID") REFERENCES "Employee"("EmployeeId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaveRequest" ADD CONSTRAINT "LeaveRequest_LeaveSessionId_fkey" FOREIGN KEY ("LeaveSessionId") REFERENCES "Session"("SessionId") ON DELETE SET NULL ON UPDATE CASCADE;
