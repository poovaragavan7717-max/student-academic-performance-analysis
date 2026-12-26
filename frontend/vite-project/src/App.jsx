import React, { useState } from "react";
import "./App.css";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";

function App() {
  const [role, setRole] = useState("Teacher");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  // Show dashboard after login
  if (isLoggedIn && role === "Teacher") {
    return <TeacherDashboard />;
  }

  if (isLoggedIn && role === "Student") {
    return (
      <>
        <StudentDashboard />
        <button
          onClick={() => setIsLoggedIn(false)}
          style={{
            margin: "20px",
            padding: "10px 20px",
            backgroundColor: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </>
    );
  }

  return (
    <div className="login-container">
      <div className="login-left">
        <h1>Student Record Management System</h1>
        <h2>Manage Records. Measure Progress.</h2>
        <p>Smart academic management for teachers and students.</p>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>Welcome Back!</h2>
          <p>Please sign in to continue</p>

          <label>Select Your Role</label>

          <div className="role-selection">
            <button
              type="button"
              className={role === "Teacher" ? "role active" : "role"}
              onClick={() => setRole("Teacher")}
            >
              Teacher
            </button>

            <button
              type="button"
              className={role === "Student" ? "role active" : "role"}
              onClick={() => setRole("Student")}
            >
              Student
            </button>
          </div>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Password</label>
            <input type="password" placeholder="Enter your password" required />

            <button className="login-button" type="submit">
              Login as {role}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
