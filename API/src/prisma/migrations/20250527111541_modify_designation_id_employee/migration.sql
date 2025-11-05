/*
  Warnings:

  - You are about to drop the column `Designation` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `EmailId` on the `Employee` table. All the data in the column will be lost.
  - Added the required column `DesignationId` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Added the required column `PersonalEmail` to the `Employee` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "Designation",
DROP COLUMN "EmailId",
ADD COLUMN     "DesignationId" BIGINT NOT NULL,
ADD COLUMN     "PersonalEmail" VARCHAR(255) NOT NULL;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_DesignationId_fkey" FOREIGN KEY ("DesignationId") REFERENCES "Designation"("DesignationId") ON DELETE RESTRICT ON UPDATE CASCADE;
