/*
  Warnings:

  - You are about to drop the column `IsAbsent` on the `LeaveRequest` table. All the data in the column will be lost.
  - You are about to drop the column `IsLOP` on the `LeaveRequest` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "LeaveRequest" DROP COLUMN "IsAbsent",
DROP COLUMN "IsLOP",
ALTER COLUMN "IsDeleted" SET DEFAULT false,
ALTER COLUMN "CreatedOn" SET DEFAULT CURRENT_TIMESTAMP;
