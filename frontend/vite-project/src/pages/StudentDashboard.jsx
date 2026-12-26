import React, { useState } from "react";
import StudentPerformance from "../components/analysis/StudentPerformance";

function StudentDashboard() {
  const [studentId, setStudentId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");

  const handleViewPerformance = (e) => {
    e.preventDefault();

    if (!studentId || Number(studentId) <= 0) {
      alert("Please enter a valid Student ID.");
      return;
    }

    setSelectedStudentId(studentId);
  };

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f1f5f9",
        minHeight: "100vh",
      }}
    >
      <h1>Student Dashboard</h1>
      <p>View your academic performance and subject-wise analysis.</p>

      <form onSubmit={handleViewPerformance}>
        <label>Enter Student ID:</label>

        <input
          type="number"
          min="1"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter your Student ID"
          style={{
            padding: "10px",
            margin: "10px",
            width: "220px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#1e40af",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          View Performance
        </button>
      </form>

      {selectedStudentId && (
        <StudentPerformance
          studentId={selectedStudentId}
          examType="Internal 1"
        />
      )}
    </div>
  );
}

export default StudentDashboard;
