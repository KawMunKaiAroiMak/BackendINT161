import SubjectRepo from '../repo/subjectRepo.js';


const studentsBySubject = async (subjectId) => {
    return SubjectRepo.getStudentsBySubject(subjectId);
};


export default { studentsBySubject };