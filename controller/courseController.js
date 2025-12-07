import CourseService from '../service/courseService.js';


const list = async (req, res) => {
    try {
        const { page = 1, limit = 10, sort = 'id', order = 'asc' } = req.query;
        const result = await CourseService.listAll({ page: +page, limit: +limit, sort, order });
        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'INTERNAL_ERROR', message: err.message });
    }
};


export default { list };