/*
  Warnings:

  - You are about to drop the column `approved_by` on the `event` table. All the data in the column will be lost.
  - Added the required column `created_by` to the `event` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "event" DROP CONSTRAINT "event_approved_by_fkey";

-- AlterTable
ALTER TABLE "event" DROP COLUMN "approved_by",
ADD COLUMN     "created_by" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "event" ADD CONSTRAINT "event_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "faculty"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
