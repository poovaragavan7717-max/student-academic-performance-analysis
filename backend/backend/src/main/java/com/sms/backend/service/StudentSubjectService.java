package com.sms.backend.service;

import com.sms.backend.entity.StudentSubject;
import com.sms.backend.repository.StudentSubjectRepository;
import com.sms.backend.repository.StudentRepository;
import com.sms.backend.repository.SubjectRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentSubjectService {

    private final StudentSubjectRepository studentSubjectRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;

    public StudentSubjectService(
            StudentSubjectRepository studentSubjectRepository,
            StudentRepository studentRepository,
            SubjectRepository subjectRepository) {

        this.studentSubjectRepository = studentSubjectRepository;
        this.studentRepository = studentRepository;
        this.subjectRepository = subjectRepository;
    }

    // Allocate subject to student
    public StudentSubject allocateSubject(
            Long studentId, Long subjectId) {

        var student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                    new RuntimeException("Student not found"));

        var subject = subjectRepository.findById(subjectId)
                .orElseThrow(() ->
                    new RuntimeException("Subject not found"));

        boolean alreadyAllocated =
                studentSubjectRepository
                .existsByStudent_IdAndSubject_Id(
                    studentId, subjectId);

        if (alreadyAllocated) {
            throw new RuntimeException(
                "Subject already allocated to this student");
        }

        StudentSubject allocation = new StudentSubject();

        allocation.setStudent(student);
        allocation.setSubject(subject);

        return studentSubjectRepository.save(allocation);
    }

    // Get all allocations
    public List<StudentSubject> getAllAllocations() {
        return studentSubjectRepository.findAll();
    }

    // Get all subjects allocated to a student
    public List<StudentSubject> getStudentSubjects(Long studentId) {
        return studentSubjectRepository
                .findByStudent_Id(studentId);
    }

    // Get all students allocated to a subject
    public List<StudentSubject> getSubjectStudents(Long subjectId) {
        return studentSubjectRepository
                .findBySubject_Id(subjectId);
    }

    // Remove subject allocation
    public void removeAllocation(Long allocationId) {

        if (!studentSubjectRepository.existsById(allocationId)) {
            throw new RuntimeException(
                "Subject allocation not found");
        }

        studentSubjectRepository.deleteById(allocationId);
    }
}