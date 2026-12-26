import React, { useEffect, useState } from "react";
import { getStudentById, updateStudent } from "../services/api";

function EditStudent({ studentId }) {
  const [student, setStudent] = useState({
    rollNumber: "",
    fullName: "",
    email: "",
    photoPath: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStudent = async () => {
      try {
        const response = await getStudentById(studentId);
        setStudent({
          rollNumber: response.data.rollNumber || "",
          fullName: response.data.fullName || "",
          email: response.data.email || "",
          photoPath: response.data.photoPath || "",
        });
      } catch (err) {
        setError("Unable to load student details.");
      } finally {
        setLoading(false);
      }
    };

    if (studentId) {
      loadStudent();
    } else {
      setError("Student ID is missing.");
      setLoading(false);
    }
  }, [studentId]);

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
      const response = await updateStudent(studentId, student);
      setStudent({
        rollNumber: response.data.rollNumber || "",
        fullName: response.data.fullName || "",
        email: response.data.email || "",
        photoPath: response.data.photoPath || "",
      });
      setMessage("Student details updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update student details.",
      );
    }
  };

  if (loading) {
    return <p>Loading student details...</p>;
  }

  return (
    <div style={{ padding: "30px", maxWidth: "600px" }}>
      <h1>Edit Student Details</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!error && (
        <form onSubmit={handleSubmit}>
          <label>Roll Number</label>
          <input
            type="text"
            name="rollNumber"
            value={student.rollNumber}
            onChange={handleChange}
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
            required
          />

          <br />
          <br />

          <label>Photo Path</label>
          <input
            type="text"
            name="photoPath"
            value={student.photoPath}
            onChange={handleChange}
          />

          <br />
          <br />

          <button type="submit">Update Student</button>
        </form>
      )}

      {message && <p style={{ color: "green" }}>{message}</p>}
    </div>
  );
}

export default EditStudent;
