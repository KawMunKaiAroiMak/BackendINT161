import express from 'express';
import SubjectController from '../controller/subjectController.js';


const router = express.Router({ mergeParams: true });

router.get('/:subjectId/students', SubjectController.studentsBySubject);


export default router;