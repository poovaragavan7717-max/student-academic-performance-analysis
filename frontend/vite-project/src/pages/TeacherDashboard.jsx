import React, { useState } from "react";
import StudentList from "./StudentList";
import AddStudent from "./AddStudent";
import Semester from "./Semester";
import Subject from "./Subject";
import StudentSubjectAllocation from "./StudentSubjectAllocation";
import Marks from "./Marks";
import ClassPerformance from "../components/analysis/ClassPerformance";

function TeacherDashboard() {
  const [activePage, setActivePage] = useState("dashboard");

  const menuStyle = {
    display: "block",
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    backgroundColor: "#1e40af",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    textAlign: "left",
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <div
        style={{
          width: "230px",
          backgroundColor: "#172554",
          color: "white",
          padding: "20px",
        }}
      >
        <h2>Teacher Panel</h2>
        <hr />

        <button style={menuStyle} onClick={() => setActivePage("dashboard")}>
          Dashboard
        </button>

        <button style={menuStyle} onClick={() => setActivePage("students")}>
          View Students
        </button>

        <button style={menuStyle} onClick={() => setActivePage("addStudent")}>
          Add Student
        </button>

        <button style={menuStyle} onClick={() => setActivePage("semester")}>
          Semester Management
        </button>

        <button style={menuStyle} onClick={() => setActivePage("subject")}>
          Subject Management
        </button>

        <button style={menuStyle} onClick={() => setActivePage("allocation")}>
          Student–Subject Allocation
        </button>

        <button style={menuStyle} onClick={() => setActivePage("marks")}>
          Marks Management
        </button>

        <button
          style={menuStyle}
          onClick={() => setActivePage("classAnalysis")}
        >
          Class Performance Analysis
        </button>
      </div>

      <div
        style={{
          flex: 1,
          padding: "30px",
          backgroundColor: "#f1f5f9",
        }}
      >
        {activePage === "dashboard" && (
          <div>
            <h1>Welcome, Teacher!</h1>
            <p>Manage students and academic records.</p>
          </div>
        )}

        {activePage === "students" && <StudentList />}
        {activePage === "addStudent" && <AddStudent />}
        {activePage === "semester" && <Semester />}
        {activePage === "subject" && <Subject />}
        {activePage === "allocation" && <StudentSubjectAllocation />}
        {activePage === "marks" && <Marks />}
        {activePage === "classAnalysis" && <ClassPerformance />}
      </div>
    </div>
  );
}

export default TeacherDashboard;
