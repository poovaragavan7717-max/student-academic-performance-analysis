package com.sms.backend.controller;

import com.sms.backend.entity.Subject;
import com.sms.backend.service.SubjectService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subjects")
@CrossOrigin(origins = "http://localhost:5173")
public class SubjectController {

    private final SubjectService subjectService;

    public SubjectController(SubjectService subjectService) {
        this.subjectService = subjectService;
    }

    // Add a new subject
    @PostMapping
    public ResponseEntity<Subject> addSubject(
            @RequestBody Subject subject) {

        Subject savedSubject =
                subjectService.addSubject(subject);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedSubject);
    }

    // Get all subjects
    @GetMapping
    public ResponseEntity<List<Subject>> getAllSubjects() {

        return ResponseEntity.ok(
                subjectService.getAllSubjects()
        );
    }

    // Get subject by ID
    @GetMapping("/{id}")
    public ResponseEntity<Subject> getSubjectById(
            @PathVariable Long id) {

        return subjectService.getSubjectById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get subjects by semester ID
    @GetMapping("/semester/{semesterId}")
    public ResponseEntity<List<Subject>> getSubjectsBySemester(
            @PathVariable Long semesterId) {

        return ResponseEntity.ok(
                subjectService.getSubjectsBySemester(semesterId)
        );
    }

    // Get subject by subject code
    @GetMapping("/code/{subjectCode}")
    public ResponseEntity<Subject> getSubjectByCode(
            @PathVariable String subjectCode) {

        return subjectService.getSubjectByCode(subjectCode)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update subject
    @PutMapping("/{id}")
    public ResponseEntity<Subject> updateSubject(
            @PathVariable Long id,
            @RequestBody Subject subject) {

        return ResponseEntity.ok(
                subjectService.updateSubject(id, subject)
        );
    }

    // Delete subject
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSubject(
            @PathVariable Long id) {

        subjectService.deleteSubject(id);

        return ResponseEntity.noContent().build();
    }
}