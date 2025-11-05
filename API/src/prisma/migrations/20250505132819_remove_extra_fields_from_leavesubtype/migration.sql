/*
  Warnings:

  - You are about to drop the column `CreatedBy` on the `LeaveSubType` table. All the data in the column will be lost.
  - You are about to drop the column `CreatedOn` on the `LeaveSubType` table. All the data in the column will be lost.
  - You are about to drop the column `IsActive` on the `LeaveSubType` table. All the data in the column will be lost.
  - You are about to drop the column `IsDeleted` on the `LeaveSubType` table. All the data in the column will be lost.
  - You are about to drop the column `ModifiedBy` on the `LeaveSubType` table. All the data in the column will be lost.
  - You are about to drop the column `ModifiedOn` on the `LeaveSubType` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "LeaveSubType" DROP COLUMN "CreatedBy",
DROP COLUMN "CreatedOn",
DROP COLUMN "IsActive",
DROP COLUMN "IsDeleted",
DROP COLUMN "ModifiedBy",
DROP COLUMN "ModifiedOn";
