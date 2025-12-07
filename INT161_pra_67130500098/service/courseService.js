import CourseRepo from '../repo/courseRepo.js';


const listAll = async ({ page, limit, sort, order }) => {
    const offset = (page - 1) * limit;
    const [data, total] = await Promise.all([
        CourseRepo.findAll({ offset, limit, sort, order }),
        CourseRepo.countAll()
    ]);
    return { page, limit, total, data };
};


export default { listAll };