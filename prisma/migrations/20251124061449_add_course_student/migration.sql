/*
  Warnings:

  - You are about to drop the `coursestudent` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `coursestudent` DROP FOREIGN KEY `CourseStudent_courseId_fkey`;

-- DropForeignKey
ALTER TABLE `coursestudent` DROP FOREIGN KEY `CourseStudent_studentId_fkey`;

-- DropTable
DROP TABLE `coursestudent`;

-- CreateTable
CREATE TABLE `course_student` (
    `courseId` INTEGER NOT NULL,
    `studentId` INTEGER NOT NULL,
    `grade` DOUBLE NOT NULL,

    INDEX `course_student_courseId_idx`(`courseId`),
    INDEX `course_student_studentId_idx`(`studentId`),
    PRIMARY KEY (`courseId`, `studentId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `course_student` ADD CONSTRAINT `course_student_courseId_fkey` FOREIGN KEY (`courseId`) REFERENCES `Course`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `course_student` ADD CONSTRAINT `course_student_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `Student`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
