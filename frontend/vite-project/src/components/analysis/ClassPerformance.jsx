import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function ClassPerformance({ examType = "Internal 1" }) {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchClassAnalysis = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:8080/api/analytics/class?examType=${encodeURIComponent(examType)}`,
        );

        if (!response.ok) {
          throw new Error("Unable to load class analysis.");
        }

        const data = await response.json();
        setAnalysis(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchClassAnalysis();
  }, [examType]);

  if (loading) return <p>Loading class performance...</p>;
  if (error) return <p>{error}</p>;

  const students = analysis?.studentRankings || [];
  const subjects = analysis?.subjectAverages || [];

  return (
    <div className="performance-container">
      <h2>Whole Class Performance Analysis</h2>

      <div className="performance-cards">
        <div className="performance-card">
          <h3>Total Students</h3>
          <p>{analysis?.studentCount ?? 0}</p>
        </div>

        <div className="performance-card">
          <h3>Class Average</h3>
          <p>{Number(analysis?.classAveragePercentage ?? 0).toFixed(2)}%</p>
        </div>
      </div>

      <h3>Subject-wise Class Average</h3>

      {subjects.length === 0 ? (
        <p>No subject data available.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={subjects}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subjectName" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="averagePercentage" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      )}

      <h3>Student Performance Ranking</h3>

      {students.length === 0 ? (
        <p>No student marks available.</p>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={students}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="studentId" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="averagePercentage" fill="#16a34a" />
            </BarChart>
          </ResponsiveContainer>

          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Student ID</th>
                <th>Total Marks</th>
                <th>Average</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.studentId}>
                  <td>{student.rank}</td>
                  <td>{student.studentId}</td>
                  <td>{student.totalMarks}</td>
                  <td>{Number(student.averagePercentage).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default ClassPerformance;
