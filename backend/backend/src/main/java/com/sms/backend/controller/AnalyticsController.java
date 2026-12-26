package com.sms.backend.controller;

import com.sms.backend.service.AnalyticsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "http://localhost:5173")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    // Individual student analysis
    @GetMapping("/student/{studentId}")
    public ResponseEntity<Map<String, Object>> getStudentAnalysis(
            @PathVariable Long studentId,
            @RequestParam String examType) {

        return ResponseEntity.ok(
                analyticsService.getStudentAnalysis(studentId, examType)
        );
    }

    // Individual student semester analysis
    @GetMapping("/student/{studentId}/semester/{semesterId}")
    public ResponseEntity<Map<String, Object>> getStudentSemesterAnalysis(
            @PathVariable Long studentId,
            @PathVariable Long semesterId,
            @RequestParam String examType) {

        return ResponseEntity.ok(
                analyticsService.getStudentSemesterAnalysis(
                        studentId, semesterId, examType
                )
        );
    }

    // Whole class analysis
    @GetMapping("/class")
    public ResponseEntity<Map<String, Object>> getClassAnalysis(
            @RequestParam String examType) {

        return ResponseEntity.ok(
                analyticsService.getClassAnalysis(examType)
        );
    }

    // Whole class semester analysis
    @GetMapping("/class/semester/{semesterId}")
    public ResponseEntity<Map<String, Object>> getClassSemesterAnalysis(
            @PathVariable Long semesterId,
            @RequestParam String examType) {

        return ResponseEntity.ok(
                analyticsService.getClassSemesterAnalysis(
                        semesterId, examType
                )
        );
    }
}