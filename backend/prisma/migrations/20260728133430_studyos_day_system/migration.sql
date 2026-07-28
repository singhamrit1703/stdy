/*
  Warnings:

  - You are about to drop the column `dayId` on the `File` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[folderId,name]` on the table `File` will be added. If there are existing duplicate values, this will fail.
  - Made the column `folderId` on table `File` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "File" DROP CONSTRAINT "File_dayId_fkey";

-- DropIndex
DROP INDEX "File_dayId_name_key";

-- AlterTable
ALTER TABLE "File" DROP COLUMN "dayId",
ALTER COLUMN "folderId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "File_folderId_name_key" ON "File"("folderId", "name");
