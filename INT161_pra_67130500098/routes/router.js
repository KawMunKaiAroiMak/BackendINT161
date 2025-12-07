import express from 'express';
import courseRoutes from './courseRoute.js';
import subjectRoutes from './subjectRoute.js';
import studentRoutes from './studentRoute.js';


const router = express.Router({ mergeParams: true });


router.use('/courses', courseRoutes);
router.use('/subjects', subjectRoutes);
router.use('/students', studentRoutes);


export default router;