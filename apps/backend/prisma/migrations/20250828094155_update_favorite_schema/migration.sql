/*
  Warnings:

  - You are about to drop the column `posterUrl` on the `Favorite` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Favorite` table. All the data in the column will be lost.
  - You are about to drop the column `year` on the `Favorite` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Favorite" DROP COLUMN "posterUrl",
DROP COLUMN "title",
DROP COLUMN "year";
