package com.sms.backend.service;

import com.sms.backend.entity.Teacher;
import com.sms.backend.repository.TeacherRepository;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class TeacherService {

    private final TeacherRepository teacherRepository;

    public TeacherService(TeacherRepository teacherRepository) {
        this.teacherRepository = teacherRepository;
    }

    // Add teacher
    public Teacher addTeacher(Teacher teacher) {

        if (teacherRepository.existsByEmail(teacher.getEmail())) {
            throw new RuntimeException("Teacher email already exists");
        }

        return teacherRepository.save(teacher);
    }

    // Get all teachers
    public List<Teacher> getAllTeachers() {
        return teacherRepository.findAll();
    }

    // Get teacher by ID
    public Optional<Teacher> getTeacherById(Long id) {
        return teacherRepository.findById(id);
    }

    // Find teacher by email
    public Optional<Teacher> getTeacherByEmail(String email) {
        return teacherRepository.findByEmail(email);
    }

    // Update teacher
    public Teacher updateTeacher(Long id, Teacher updatedTeacher) {

        Teacher teacher = teacherRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Teacher not found"));

        teacher.setTeacherName(updatedTeacher.getTeacherName());
        teacher.setEmail(updatedTeacher.getEmail());

        return teacherRepository.save(teacher);
    }

    // Delete teacher
    public void deleteTeacher(Long id) {

        if (!teacherRepository.existsById(id)) {
            throw new RuntimeException("Teacher not found");
        }

        teacherRepository.deleteById(id);
    }
}