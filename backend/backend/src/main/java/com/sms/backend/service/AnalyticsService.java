package com.sms.backend.service;

import com.sms.backend.entity.Marks;
import com.sms.backend.repository.MarksRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@Transactional(readOnly = true)
public class AnalyticsService {

    private final MarksRepository marksRepository;

    public AnalyticsService(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    // Individual student analysis
    public Map<String, Object> getStudentAnalysis(
            Long studentId, String examType) {

        List<Marks> marksList =
                marksRepository.findByStudentSubject_Student_IdAndExamType(
                        studentId, examType);

        return calculateAnalysis(marksList);
    }

    // Individual semester analysis
    public Map<String, Object> getStudentSemesterAnalysis(
            Long studentId, Long semesterId, String examType) {

        List<Marks> marksList =
                marksRepository
                .findByStudentSubject_Student_IdAndStudentSubject_Subject_Semester_IdAndExamType(
                        studentId, semesterId, examType);

        return calculateAnalysis(marksList);
    }

    // Whole class analysis
    public Map<String, Object> getClassAnalysis(String examType) {

        List<Marks> marksList =
                marksRepository.findByExamType(examType);

        return calculateClassAnalysis(marksList);
    }

    // Semester-wise class analysis
    public Map<String, Object> getClassSemesterAnalysis(
            Long semesterId, String examType) {

        List<Marks> marksList =
                marksRepository
                .findByStudentSubject_Subject_Semester_IdAndExamType(
                        semesterId, examType);

        return calculateClassAnalysis(marksList);
    }

    // Individual student calculations
    private Map<String, Object> calculateAnalysis(
            List<Marks> marksList) {

        Map<String, Object> result = new LinkedHashMap<>();

        double total = 0;
        double maximum = 0;
        double highest = 0;
        double lowest = Double.MAX_VALUE;

        List<Map<String, Object>> subjects = new ArrayList<>();

        for (Marks mark : marksList) {

            double obtained = mark.getMarksObtained();

            double max = mark.getStudentSubject()
                    .getSubject().getMaximumMarks();

            total += obtained;
            maximum += max;

            highest = Math.max(highest, obtained);
            lowest = Math.min(lowest, obtained);

            Map<String, Object> subject = new LinkedHashMap<>();

            subject.put("subjectName",
                    mark.getStudentSubject()
                    .getSubject().getSubjectName());

            subject.put("marksObtained", obtained);
            subject.put("maximumMarks", max);

            subject.put("percentage",
                    max > 0 ? obtained / max * 100 : 0);

            subjects.add(subject);
        }

        result.put("totalMarks", total);
        result.put("maximumMarks", maximum);

        result.put("averagePercentage",
                maximum > 0 ? total / maximum * 100 : 0);

        result.put("highestMarks",
                marksList.isEmpty() ? 0 : highest);

        result.put("lowestMarks",
                marksList.isEmpty() ? 0 : lowest);

        result.put("subjectCount", marksList.size());
        result.put("subjectPerformance", subjects);

        return result;
    }

    // Whole class calculations
    private Map<String, Object> calculateClassAnalysis(
            List<Marks> marksList) {

        Map<String, Object> result = new LinkedHashMap<>();

        Map<Long, List<Marks>> studentGroups = new HashMap<>();

        Map<String, List<Double>> subjectGroups = new TreeMap<>();

        for (Marks mark : marksList) {

            Long studentId = mark.getStudentSubject()
                    .getStudent().getId();

            String subjectName = mark.getStudentSubject()
                    .getSubject().getSubjectName();

            double obtained = mark.getMarksObtained();

            double maximum = mark.getStudentSubject()
                    .getSubject().getMaximumMarks();

            studentGroups.computeIfAbsent(
                    studentId, k -> new ArrayList<>()).add(mark);

            double percentage = maximum > 0
                    ? obtained / maximum * 100 : 0;

            subjectGroups.computeIfAbsent(
                    subjectName, k -> new ArrayList<>())
                    .add(percentage);
        }

        List<Map<String, Object>> students = new ArrayList<>();

        double totalPercentage = 0;

        for (Map.Entry<Long, List<Marks>> entry
                : studentGroups.entrySet()) {

            Map<String, Object> studentAnalysis =
                    calculateAnalysis(entry.getValue());

            double percentage =
                    (double) studentAnalysis.get("averagePercentage");

            totalPercentage += percentage;

            Map<String, Object> student = new LinkedHashMap<>();

            student.put("studentId", entry.getKey());
            student.put("totalMarks",
                    studentAnalysis.get("totalMarks"));

            student.put("averagePercentage", percentage);

            students.add(student);
        }

        students.sort((a, b) ->
                Double.compare(
                        (double) b.get("averagePercentage"),
                        (double) a.get("averagePercentage")));

        for (int i = 0; i < students.size(); i++) {
            students.get(i).put("rank", i + 1);
        }

        List<Map<String, Object>> subjectAverages =
                new ArrayList<>();

        for (Map.Entry<String, List<Double>> entry
                : subjectGroups.entrySet()) {

            double sum = entry.getValue().stream()
                    .mapToDouble(Double::doubleValue).sum();

            Map<String, Object> subject = new LinkedHashMap<>();

            subject.put("subjectName", entry.getKey());
            subject.put("averagePercentage",
                    sum / entry.getValue().size());

            subjectAverages.add(subject);
        }

        result.put("studentCount", students.size());

        result.put("classAveragePercentage",
                students.isEmpty() ? 0 :
                totalPercentage / students.size());

        result.put("studentRankings", students);
        result.put("subjectAverages", subjectAverages);

        return result;
    }
}