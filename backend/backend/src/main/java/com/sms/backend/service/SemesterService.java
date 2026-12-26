package com.sms.backend.service;

import com.sms.backend.entity.Semester;
import com.sms.backend.repository.SemesterRepository;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class SemesterService {

    private final SemesterRepository semesterRepository;

    public SemesterService(SemesterRepository semesterRepository) {
        this.semesterRepository = semesterRepository;
    }

    // Add semester
    public Semester addSemester(Semester semester) {

        boolean exists =
            semesterRepository.existsBySemesterNumberAndAcademicYear(
                semester.getSemesterNumber(),
                semester.getAcademicYear()
            );

        if (exists) {
            throw new RuntimeException("Semester already exists");
        }

        return semesterRepository.save(semester);
    }

    // Get all semesters
    public List<Semester> getAllSemesters() {
        return semesterRepository.findAll();
    }

    // Get semester by ID
    public Optional<Semester> getSemesterById(Long id) {
        return semesterRepository.findById(id);
    }

    // Get active semesters
    public List<Semester> getActiveSemesters() {
        return semesterRepository.findByActiveTrue();
    }

    // Update semester
    public Semester updateSemester(Long id, Semester updatedSemester) {

        Semester semester = semesterRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Semester not found"));

        semester.setSemesterNumber(updatedSemester.getSemesterNumber());
        semester.setAcademicYear(updatedSemester.getAcademicYear());
        semester.setStartDate(updatedSemester.getStartDate());
        semester.setEndDate(updatedSemester.getEndDate());
        semester.setActive(updatedSemester.isActive());

        return semesterRepository.save(semester);
    }

    // Delete semester
    public void deleteSemester(Long id) {

        if (!semesterRepository.existsById(id)) {
            throw new RuntimeException("Semester not found");
        }

        semesterRepository.deleteById(id);
    }
}