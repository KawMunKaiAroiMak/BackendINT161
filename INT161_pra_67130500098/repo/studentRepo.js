import prisma from '../db/prismaClient.js';


const addCourseToStudent = async ({ studentId, courseId, grade }) => {
    const created = await prisma.courseStudent.create({
        data: {
            courseId,
            studentId,
            grade
        }
    });
    return created;
};


const removeCourseFromStudent = async ({ studentId, courseId }) => {
    await prisma.courseStudent.delete({ where: { courseId_studentId: { courseId, studentId } } });
};


export default { addCourseToStudent, removeCourseFromStudent };