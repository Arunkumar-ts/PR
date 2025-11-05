-- CreateTable
CREATE TABLE "LeaveRequest" (
    "LeaveRequestID" SERIAL NOT NULL,
    "EmployeeID" INTEGER NOT NULL,
    "DateOfLeave" TIMESTAMP(3) NOT NULL,
    "IsAbsent" BOOLEAN NOT NULL,
    "LeaveTypeId" BIGINT,
    "LeaveSubTypeId" INTEGER,
    "Notes" TEXT,
    "IsLOP" BOOLEAN NOT NULL,
    "IsDeleted" BOOLEAN NOT NULL,
    "CreatedBy" INTEGER NOT NULL,
    "CreatedOn" TIMESTAMP(3) NOT NULL,
    "ModifiedBy" INTEGER,
    "ModifiedOn" TIMESTAMP(3),
    "LeaveSessionId" INTEGER,

    CONSTRAINT "LeaveRequest_pkey" PRIMARY KEY ("LeaveRequestID")
);

-- AddForeignKey
ALTER TABLE "LeaveRequest" ADD CONSTRAINT "LeaveRequest_LeaveTypeId_fkey" FOREIGN KEY ("LeaveTypeId") REFERENCES "LeaveType"("LeaveTypeId") ON DELETE SET NULL ON UPDATE CASCADE;
