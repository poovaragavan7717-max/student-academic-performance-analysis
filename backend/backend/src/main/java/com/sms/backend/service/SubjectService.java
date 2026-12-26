package com.sms.backend.service;

import com.sms.backend.entity.Subject;
import com.sms.backend.repository.SubjectRepository;
import com.sms.backend.repository.SemesterRepository;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class SubjectService {

    private final SubjectRepository subjectRepository;
    private final SemesterRepository semesterRepository;

    public SubjectService(
            SubjectRepository subjectRepository,
            SemesterRepository semesterRepository) {
        this.subjectRepository = subjectRepository;
        this.semesterRepository = semesterRepository;
    }

    // Add subject
    public Subject addSubject(Subject subject) {

        if (subjectRepository.existsBySubjectCode(
                subject.getSubjectCode())) {
            throw new RuntimeException("Subject code already exists");
        }

        Long semesterId = subject.getSemester().getId();

        var semester = semesterRepository.findById(semesterId)
                .orElseThrow(() ->
                    new RuntimeException("Semester not found"));

        subject.setSemester(semester);

        return subjectRepository.save(subject);
    }

    // Get all subjects
    public List<Subject> getAllSubjects() {
        return subjectRepository.findAll();
    }

    // Get subject by ID
    public Optional<Subject> getSubjectById(Long id) {
        return subjectRepository.findById(id);
    }

    // Get subjects by semester
    public List<Subject> getSubjectsBySemester(Long semesterId) {
        return subjectRepository.findBySemester_Id(semesterId);
    }

    // Search subject by code
    public Optional<Subject> getSubjectByCode(String subjectCode) {
        return subjectRepository.findBySubjectCode(subjectCode);
    }

    // Update subject
    public Subject updateSubject(Long id, Subject updatedSubject) {

        Subject subject = subjectRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Subject not found"));

        subject.setSubjectCode(updatedSubject.getSubjectCode());
        subject.setSubjectName(updatedSubject.getSubjectName());
        subject.setMaximumMarks(updatedSubject.getMaximumMarks());
        subject.setCredits(updatedSubject.getCredits());

        if (updatedSubject.getSemester() != null
                && updatedSubject.getSemester().getId() != null) {

            var semester = semesterRepository.findById(
                    updatedSubject.getSemester().getId())
                    .orElseThrow(() ->
                        new RuntimeException("Semester not found"));

            subject.setSemester(semester);
        }

        return subjectRepository.save(subject);
    }

    // Delete subject
    public void deleteSubject(Long id) {

        if (!subjectRepository.existsById(id)) {
            throw new RuntimeException("Subject not found");
        }

        subjectRepository.deleteById(id);
    }
}