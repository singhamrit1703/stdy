/*
  Warnings:

  - The values [INCOMPLETE] on the enum `DayStatus` will be removed. If these variants are still used in the database, this will fail.
  - A unique constraint covering the columns `[userId,date]` on the table `Day` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `Day` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "DayStatus_new" AS ENUM ('ACTIVE', 'COMPLETED', 'SKIPPED');
ALTER TABLE "public"."Day" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Day" ALTER COLUMN "status" TYPE "DayStatus_new" USING ("status"::text::"DayStatus_new");
ALTER TYPE "DayStatus" RENAME TO "DayStatus_old";
ALTER TYPE "DayStatus_new" RENAME TO "DayStatus";
DROP TYPE "public"."DayStatus_old";
ALTER TABLE "Day" ALTER COLUMN "status" SET DEFAULT 'ACTIVE';
COMMIT;

-- DropForeignKey
ALTER TABLE "Day" DROP CONSTRAINT "Day_userId_fkey";

-- AlterTable
ALTER TABLE "Day" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Day_userId_date_key" ON "Day"("userId", "date");

-- AddForeignKey
ALTER TABLE "Day" ADD CONSTRAINT "Day_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
