import StudentRepo from '../repo/studentRepo.js';


const addCourse = async (studentId, courseId, grade) => {
    return StudentRepo.addCourseToStudent({ studentId, courseId, grade });
};


const removeCourse = async (studentId, courseId) => {
    return StudentRepo.removeCourseFromStudent({ studentId, courseId });
};


export default { addCourse, removeCourse };