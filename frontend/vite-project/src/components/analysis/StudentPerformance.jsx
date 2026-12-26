import React, { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

function StudentPerformance({ studentId, examType = "Internal" }) {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!studentId) {
      setLoading(false);
      setError("Student ID is not available.");
      return;
    }

    const fetchAnalysis = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:8080/api/analytics/student/${studentId}?examType=${encodeURIComponent(examType)}`,
        );

        if (!response.ok) {
          throw new Error("Unable to load student performance.");
        }

        const data = await response.json();
        setAnalysis(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [studentId, examType]);

  if (loading) {
    return <p>Loading student performance...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const subjects = analysis?.subjectPerformance || [];

  const chartData = subjects.map((subject) => ({
    subject: subject.subjectName,
    marks: Number(subject.marksObtained || 0),
    maximumMarks: Number(subject.maximumMarks || 0),
    percentage: Number(subject.percentage || 0),
  }));

  const highest = subjects.length
    ? Math.max(...subjects.map((s) => Number(s.marksObtained || 0)))
    : 0;

  const lowest = subjects.length
    ? Math.min(...subjects.map((s) => Number(s.marksObtained || 0)))
    : 0;

  return (
    <div className="performance-container">
      <h2>Student Performance Analysis</h2>

      <div className="performance-cards">
        <div className="performance-card">
          <h3>Total Marks</h3>
          <p>{analysis?.totalMarks ?? 0}</p>
        </div>

        <div className="performance-card">
          <h3>Average Percentage</h3>
          <p>{Number(analysis?.averagePercentage ?? 0).toFixed(2)}%</p>
        </div>

        <div className="performance-card">
          <h3>Highest Marks</h3>
          <p>{highest}</p>
        </div>

        <div className="performance-card">
          <h3>Lowest Marks</h3>
          <p>{lowest}</p>
        </div>
      </div>

      <h3>Subject-wise Marks Graph</h3>

      {chartData.length === 0 ? (
        <p>No subject marks available for the graph.</p>
      ) : (
        <div style={{ width: "100%", height: "350px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="marks" name="Marks Obtained" />
              <Bar dataKey="maximumMarks" name="Maximum Marks" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <h3>Subject-wise Percentage Graph</h3>

      {chartData.length > 0 && (
        <div style={{ width: "100%", height: "350px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="percentage"
                name="Percentage"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <h3>Subject-wise Performance Details</h3>

      {subjects.length === 0 ? (
        <p>No subject marks available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Marks</th>
              <th>Maximum Marks</th>
              <th>Percentage</th>
            </tr>
          </thead>

          <tbody>
            {subjects.map((subject, index) => (
              <tr key={index}>
                <td>{subject.subjectName}</td>
                <td>{subject.marksObtained}</td>
                <td>{subject.maximumMarks}</td>
                <td>{Number(subject.percentage ?? 0).toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentPerformance;
