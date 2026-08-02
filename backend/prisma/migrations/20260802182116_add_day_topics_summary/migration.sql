-- AlterTable
ALTER TABLE "Day" ADD COLUMN     "summary" TEXT,
ADD COLUMN     "topics" TEXT[] DEFAULT ARRAY[]::TEXT[];
