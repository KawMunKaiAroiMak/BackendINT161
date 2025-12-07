import express from 'express';
import CourseController from '../controller/courseController.js';


const router = express.Router({ mergeParams: true });

router.get('/', CourseController.list);


export default router;