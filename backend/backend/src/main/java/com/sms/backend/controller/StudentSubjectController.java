package com.sms.backend.controller;

import com.sms.backend.entity.StudentSubject;
import com.sms.backend.service.StudentSubjectService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student-subjects")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentSubjectController {

    private final StudentSubjectService studentSubjectService;

    public StudentSubjectController(
            StudentSubjectService studentSubjectService) {
        this.studentSubjectService = studentSubjectService;
    }

    // Allocate a subject to a student
    @PostMapping
    public ResponseEntity<StudentSubject> allocateSubject(
            @RequestParam Long studentId,
            @RequestParam Long subjectId) {

        StudentSubject savedAllocation =
                studentSubjectService.allocateSubject(
                        studentId, subjectId);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedAllocation);
    }

    // Get all allocations
    @GetMapping
    public ResponseEntity<List<StudentSubject>> getAllAllocations() {
        return ResponseEntity.ok(
                studentSubjectService.getAllAllocations());
    }

    // Get subjects of a student
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<StudentSubject>> getStudentSubjects(
            @PathVariable Long studentId) {
        return ResponseEntity.ok(
                studentSubjectService.getStudentSubjects(studentId));
    }

    // Get students of a subject
    @GetMapping("/subject/{subjectId}")
    public ResponseEntity<List<StudentSubject>> getSubjectStudents(
            @PathVariable Long subjectId) {
        return ResponseEntity.ok(
                studentSubjectService.getSubjectStudents(subjectId));
    }

    // Remove an allocation
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeAllocation(
            @PathVariable Long id) {
        studentSubjectService.removeAllocation(id);
        return ResponseEntity.noContent().build();
    }
}