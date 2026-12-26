import React, { useEffect, useState } from "react";
import { getAllStudents, deleteStudent } from "../services/api";
import EditStudent from "./EditStudent";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  const loadStudents = async () => {
    try {
      const response = await getAllStudents();
      setStudents(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load student records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmed) return;

    try {
      await deleteStudent(id);
      alert("Student deleted successfully!");
      loadStudents();
    } catch (err) {
      setError("Unable to delete student.");
    }
  };

  if (loading) {
    return <p>Loading student records...</p>;
  }

  if (selectedStudentId !== null) {
    return (
      <div>
        <button
          onClick={() => {
            setSelectedStudentId(null);
            loadStudents();
          }}
        >
          Back to Student List
        </button>

        <EditStudent studentId={selectedStudentId} />
      </div>
    );
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Records</h1>
      <p>View, edit and delete registered students.</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {students.length === 0 && (
        <p>No student records found. Add your first student!</p>
      )}

      {students.length > 0 && (
        <table
          border="1"
          cellPadding="12"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Roll Number</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.rollNumber}</td>
                <td>{student.fullName}</td>
                <td>{student.email}</td>

                <td>
                  <button onClick={() => setSelectedStudentId(student.id)}>
                    Edit
                  </button>{" "}
                  <button onClick={() => handleDelete(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
