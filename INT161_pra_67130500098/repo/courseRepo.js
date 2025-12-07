import prisma from '../db/prismaClient.js';


const findAll = async ({ offset, limit, sort, order }) => {
    const data = await prisma.course.findMany({
        skip: offset,
        take: limit,
        orderBy: { [sort]: order,
        },
        include: { subject: true }
    });
    return data.map(c => ({ id: c.id, subject_id: c.subjectId, year: c.year, subject: c.subject }));
};


const countAll = async () => {
    const count = await prisma.course.count();
    return count;
};


export default { findAll, countAll };