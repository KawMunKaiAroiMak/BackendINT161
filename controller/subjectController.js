import SubjectService from '../service/subjectService.js';

const studentsBySubject = async (req, res) => {
    try {
        const { subjectId } = req.params;

        const students = await SubjectService.studentsBySubject(subjectId);

        res.json({ data: students });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "INTERNAL_ERROR",
            message: error.message
        });
    }
};

export default { studentsBySubject };
