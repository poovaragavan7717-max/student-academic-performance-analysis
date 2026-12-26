package com.sms.backend.controller;

import com.sms.backend.entity.Semester;
import com.sms.backend.service.SemesterService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/semesters")
@CrossOrigin(origins = "http://localhost:5173")
public class SemesterController {

    private final SemesterService semesterService;

    public SemesterController(SemesterService semesterService) {
        this.semesterService = semesterService;
    }

    // Add a new semester
    @PostMapping
    public ResponseEntity<Semester> addSemester(
            @RequestBody Semester semester) {

        Semester savedSemester =
                semesterService.addSemester(semester);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedSemester);
    }

    // Get all semesters
    @GetMapping
    public ResponseEntity<List<Semester>> getAllSemesters() {

        return ResponseEntity.ok(
                semesterService.getAllSemesters()
        );
    }

    // Get semester by ID
    @GetMapping("/{id}")
    public ResponseEntity<Semester> getSemesterById(
            @PathVariable Long id) {

        return semesterService.getSemesterById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get active semester
    @GetMapping("/active")
    public ResponseEntity<List<Semester>> getActiveSemesters() {

        return ResponseEntity.ok(
                semesterService.getActiveSemesters()
        );
    }

    // Update semester
    @PutMapping("/{id}")
    public ResponseEntity<Semester> updateSemester(
            @PathVariable Long id,
            @RequestBody Semester semester) {

        return ResponseEntity.ok(
                semesterService.updateSemester(id, semester)
        );
    }

    // Delete semester
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSemester(
            @PathVariable Long id) {

        semesterService.deleteSemester(id);

        return ResponseEntity.noContent().build();
    }
}