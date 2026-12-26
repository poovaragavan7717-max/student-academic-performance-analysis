package com.sms.backend.repository;

import com.sms.backend.entity.StudentSubject;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StudentSubjectRepository
        extends JpaRepository<StudentSubject, Long> {

    List<StudentSubject> findByStudent_Id(Long studentId);

    List<StudentSubject> findBySubject_Id(Long subjectId);

    Optional<StudentSubject> findByStudent_IdAndSubject_Id(
        Long studentId,
        Long subjectId
    );

    boolean existsByStudent_IdAndSubject_Id(
        Long studentId,
        Long subjectId
    );
}