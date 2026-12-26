package com.sms.backend.service;

import com.sms.backend.entity.Marks;
import com.sms.backend.entity.StudentSubject;
import com.sms.backend.repository.MarksRepository;
import com.sms.backend.repository.StudentSubjectRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentSubjectRepository studentSubjectRepository;

    public MarksService(
            MarksRepository marksRepository,
            StudentSubjectRepository studentSubjectRepository) {

        this.marksRepository = marksRepository;
        this.studentSubjectRepository = studentSubjectRepository;
    }

    // Add marks for a particular exam
    public Marks addMarks(
            Long studentSubjectId,
            Double marksObtained,
            String examType,
            String remarks) {

        StudentSubject allocation =
                studentSubjectRepository.findById(studentSubjectId)
                .orElseThrow(() ->
                    new RuntimeException("Student subject allocation not found"));

        validateMarks(marksObtained, allocation);
        validateExamType(examType);

        if (marksRepository.existsByStudentSubject_IdAndExamType(
                studentSubjectId, examType)) {
            throw new RuntimeException(
                    "Marks already entered for this exam type");
        }

        Marks marks = new Marks();
        marks.setStudentSubject(allocation);
        marks.setMarksObtained(marksObtained);
        marks.setExamType(examType);
        marks.setRemarks(remarks);

        return marksRepository.save(marks);
    }

    // Validate marks
    private void validateMarks(
            Double marksObtained,
            StudentSubject allocation) {

        if (marksObtained == null || marksObtained < 0) {
            throw new RuntimeException("Marks cannot be negative or empty");
        }

        if (marksObtained >
                allocation.getSubject().getMaximumMarks()) {
            throw new RuntimeException("Marks exceed maximum marks");
        }
    }

    // Validate exam type
    private void validateExamType(String examType) {

        if (examType == null || examType.isBlank()) {
            throw new RuntimeException("Exam type is required");
        }
    }

    // Get all marks
    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    // Get marks by ID
    public Marks getMarksById(Long id) {
        return marksRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Marks record not found"));
    }

    // Get all marks of a student
    public List<Marks> getStudentMarks(Long studentId) {
        return marksRepository
                .findByStudentSubject_Student_Id(studentId);
    }

    // Get marks for a subject
    public List<Marks> getSubjectMarks(Long subjectId) {
        return marksRepository
                .findByStudentSubject_Subject_Id(subjectId);
    }

    // Update an existing exam record
    public Marks updateMarks(
            Long id,
            Double updatedMarks,
            String examType,
            String remarks) {

        Marks marks = getMarksById(id);

        validateMarks(updatedMarks, marks.getStudentSubject());
        validateExamType(examType);

        Long allocationId = marks.getStudentSubject().getId();

        marksRepository.findByStudentSubject_IdAndExamType(
                allocationId, examType
        ).ifPresent(existing -> {
            if (!existing.getId().equals(id)) {
                throw new RuntimeException(
                        "Another record already exists for this exam type");
            }
        });

        marks.setMarksObtained(updatedMarks);
        marks.setExamType(examType);
        marks.setRemarks(remarks);

        return marksRepository.save(marks);
    }

    // Delete marks
    public void deleteMarks(Long id) {

        if (!marksRepository.existsById(id)) {
            throw new RuntimeException("Marks record not found");
        }

        marksRepository.deleteById(id);
    }
}