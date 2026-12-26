import React, { useState } from "react";
import { addStudent } from "../services/api";

function AddStudent() {
  const [student, setStudent] = useState({
    rollNumber: "",
    fullName: "",
    email: "",
    photoPath: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await addStudent(student);

      setMessage(`Student ${response.data.fullName} added successfully!`);

      setStudent({
        rollNumber: "",
        fullName: "",
        email: "",
        photoPath: "",
      });
    } catch (err) {
      console.error("Error adding student:", err);

      setError(
        err.response?.data?.message ||
          "Unable to add student. Please check the backend.",
      );
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px" }}>
      <h1>Add New Student</h1>
      <p>Enter the student's academic and personal details.</p>

      <form onSubmit={handleSubmit}>
        <label>Roll Number</label>
        <input
          type="text"
          name="rollNumber"
          value={student.rollNumber}
          onChange={handleChange}
          placeholder="Enter roll number"
          required
        />

        <br />
        <br />

        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={student.fullName}
          onChange={handleChange}
          placeholder="Enter full name"
          required
        />

        <br />
        <br />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="Enter email address"
          required
        />

        <br />
        <br />

        <label>Student Photo Path</label>
        <input
          type="text"
          name="photoPath"
          value={student.photoPath}
          onChange={handleChange}
          placeholder="Enter photo path (optional)"
        />

        <br />
        <br />

        <button type="submit">Save Student</button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default AddStudent;
