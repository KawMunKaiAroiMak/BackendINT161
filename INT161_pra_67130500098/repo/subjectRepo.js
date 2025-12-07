import prisma from '../db/prismaClient.js';

const getStudentsBySubject = async (subjectId) => {
    return prisma.courseStudent.findMany({
        where: {
            course: {
                subjectId: Number(subjectId)
            }
        },
        include: {
            student: true,
            course: true
        }
    });
};

export default {
    getStudentsBySubject
};
