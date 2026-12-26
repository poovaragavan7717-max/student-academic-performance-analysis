package com.sms.backend.repository;

import com.sms.backend.entity.Semester;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;

public interface SemesterRepository extends JpaRepository<Semester, Long> {

    Optional<Semester> findBySemesterNumberAndAcademicYear(
        Integer semesterNumber,
        String academicYear
    );

    List<Semester> findByActiveTrue();

    boolean existsBySemesterNumberAndAcademicYear(
        Integer semesterNumber,
        String academicYear
    );
}