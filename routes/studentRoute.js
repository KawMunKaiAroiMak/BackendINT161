import express from 'express';
import StudentController from '../controller/studentController.js';


const router = express.Router({ mergeParams: true });

router.post('/:studentId/courses', StudentController.addCourseToStudent);

router.delete('/:studentId/courses/:courseId', StudentController.removeCourseFromStudent);


export default router;