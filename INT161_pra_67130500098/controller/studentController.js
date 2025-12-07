import StudentService from '../service/studentService.js';


const addCourseToStudent = async (req, res) => {
    try {
        const studentId = parseInt(req.params.studentId);
        const { courseId, grade } = req.body;
        if (!courseId || typeof grade !== 'number') {
            return res.status(400).json({ error: 'BAD_REQUEST', message: 'courseId and grade required' });
        }
        const inserted = await StudentService.addCourse(studentId, courseId, grade);
        res.status(201).json(inserted);
    } catch (err) {
        console.error(err);
        if (err.code === 'P2002' || err.message?.includes('Unique constraint')) {
            return res.status(409).json({ error: 'ALREADY_EXISTS', message: 'Course already added for this student' });
        }
        res.status(500).json({ error: 'INTERNAL_ERROR', message: err.message });
    }
};


const removeCourseFromStudent = async (req, res) => {
    try {
        const studentId = parseInt(req.params.studentId);
        const courseId = parseInt(req.params.courseId);
        await StudentService.removeCourse(studentId, courseId);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'INTERNAL_ERROR', message: err.message });
    }
};


export default { addCourseToStudent, removeCourseFromStudent };