/*
  Warnings:

  - You are about to drop the `Note` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "FileType" AS ENUM ('CPP', 'C', 'PYTHON', 'JAVA', 'JAVASCRIPT', 'TYPESCRIPT', 'HTML', 'CSS', 'JSON', 'MARKDOWN', 'TEXT');

-- DropForeignKey
ALTER TABLE "Note" DROP CONSTRAINT "Note_dayId_fkey";

-- DropTable
DROP TABLE "Note";

-- CreateTable
CREATE TABLE "File" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "FileType" NOT NULL,
    "content" TEXT NOT NULL,
    "isPinned" BOOLEAN NOT NULL DEFAULT false,
    "isFavorite" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "dayId" TEXT NOT NULL,

    CONSTRAINT "File_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "File_dayId_name_key" ON "File"("dayId", "name");

-- AddForeignKey
ALTER TABLE "File" ADD CONSTRAINT "File_dayId_fkey" FOREIGN KEY ("dayId") REFERENCES "Day"("id") ON DELETE CASCADE ON UPDATE CASCADE;
