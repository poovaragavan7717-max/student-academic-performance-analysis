package com.sms.backend.repository;

import com.sms.backend.entity.Marks;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MarksRepository extends JpaRepository<Marks, Long> {

    // Existing methods
    Optional<Marks> findByStudentSubject_Id(Long studentSubjectId);

    List<Marks> findByStudentSubject_Student_Id(Long studentId);

    List<Marks> findByStudentSubject_Subject_Id(Long subjectId);

    Optional<Marks> findByStudentSubject_IdAndExamType(
        Long studentSubjectId,
        String examType
    );

    boolean existsByStudentSubject_Id(Long studentSubjectId);

    boolean existsByStudentSubject_IdAndExamType(
        Long studentSubjectId,
        String examType
    );

    // Individual student analysis
    List<Marks> findByStudentSubject_Student_IdAndExamType(
        Long studentId,
        String examType
    );

    // Whole class analysis
    List<Marks> findByExamType(String examType);

    // Semester-wise individual analysis
    List<Marks> findByStudentSubject_Student_IdAndStudentSubject_Subject_Semester_IdAndExamType(
        Long studentId,
        Long semesterId,
        String examType
    );

    // Semester-wise whole class analysis
    List<Marks> findByStudentSubject_Subject_Semester_IdAndExamType(
        Long semesterId,
        String examType
    );
}