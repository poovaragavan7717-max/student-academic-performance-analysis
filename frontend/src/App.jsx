import React, { useState } from "react";
import "./App.css";

function App() {
  const [role, setRole] = useState("Teacher");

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
              className={role === "Teacher" ? "role active" : "role"}
              onClick={() => setRole("Teacher")}
            >
              Teacher
            </button>

            <button
              className={role === "Student" ? "role active" : "role"}
              onClick={() => setRole("Student")}
            >
              Student
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert(role + " login interface is ready!");
            }}
          >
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
