package com.sms.backend.controller;

import com.sms.backend.entity.Marks;
import com.sms.backend.service.MarksService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
@CrossOrigin(origins = "http://localhost:5173")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    // Add marks for an exam
    @PostMapping
    public ResponseEntity<Marks> addMarks(
            @RequestParam Long studentSubjectId,
            @RequestParam Double marksObtained,
            @RequestParam String examType,
            @RequestParam(required = false) String remarks) {

        Marks savedMarks = marksService.addMarks(
                studentSubjectId,
                marksObtained,
                examType,
                remarks
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedMarks);
    }

    // Get all marks
    @GetMapping
    public ResponseEntity<List<Marks>> getAllMarks() {
        return ResponseEntity.ok(marksService.getAllMarks());
    }

    // Get marks by ID
    @GetMapping("/{id}")
    public ResponseEntity<Marks> getMarksById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                marksService.getMarksById(id));
    }

    // Get marks of a student
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Marks>> getStudentMarks(
            @PathVariable Long studentId) {

        return ResponseEntity.ok(
                marksService.getStudentMarks(studentId));
    }

    // Get marks of a subject
    @GetMapping("/subject/{subjectId}")
    public ResponseEntity<List<Marks>> getSubjectMarks(
            @PathVariable Long subjectId) {

        return ResponseEntity.ok(
                marksService.getSubjectMarks(subjectId));
    }

    // Get marks for a student-subject allocation
    @GetMapping("/allocation/{studentSubjectId}")
    public ResponseEntity<List<Marks>> getAllocationMarks(
            @PathVariable Long studentSubjectId) {

        return ResponseEntity.ok(
                marksService.getAllMarks().stream()
                        .filter(mark -> mark.getStudentSubject()
                                .getId().equals(studentSubjectId))
                        .toList()
        );
    }

    // Update marks
    @PutMapping("/{id}")
    public ResponseEntity<Marks> updateMarks(
            @PathVariable Long id,
            @RequestParam Double marksObtained,
            @RequestParam String examType,
            @RequestParam(required = false) String remarks) {

        Marks updatedMarks = marksService.updateMarks(
                id,
                marksObtained,
                examType,
                remarks
        );

        return ResponseEntity.ok(updatedMarks);
    }

    // Delete marks
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMarks(
            @PathVariable Long id) {

        marksService.deleteMarks(id);

        return ResponseEntity.noContent().build();
    }
}