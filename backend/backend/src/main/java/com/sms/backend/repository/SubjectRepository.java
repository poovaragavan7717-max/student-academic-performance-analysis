package com.sms.backend.repository;

import com.sms.backend.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SubjectRepository extends JpaRepository<Subject, Long> {

    Optional<Subject> findBySubjectCode(String subjectCode);

    List<Subject> findBySubjectNameContainingIgnoreCase(String subjectName);

    List<Subject> findBySemester_Id(Long semesterId);

    boolean existsBySubjectCode(String subjectCode);
}