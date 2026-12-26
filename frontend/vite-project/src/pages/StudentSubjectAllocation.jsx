import React, { useEffect, useState } from "react";
import api from "../services/api";

function StudentSubjectAllocation() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [allocations, setAllocations] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [subjectId, setSubjectId] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [studentResponse, subjectResponse, allocationResponse] =
        await Promise.all([
          api.get("/students"),
          api.get("/subjects"),
          api.get("/student-subjects"),
        ]);

      setStudents(studentResponse.data);
      setSubjects(subjectResponse.data);
      setAllocations(allocationResponse.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load allocation details.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAllocate = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await api.post("/student-subjects", null, {
        params: {
          studentId: Number(studentId),
          subjectId: Number(subjectId),
        },
      });

      setMessage("Subject allocated successfully!");
      setStudentId("");
      setSubjectId("");

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to allocate subject. Check whether it is already allocated.",
      );
    }
  };

  const handleRemove = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this subject allocation?",
    );

    if (!confirmed) return;

    try {
      await api.delete(`/student-subjects/${id}`);
      setMessage("Subject allocation removed successfully!");
      setError("");
      await loadData();
    } catch (err) {
      setError("Unable to remove subject allocation.");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student–Subject Allocation</h1>
      <p>Assign subjects to students.</p>

      <h2>Allocate Subject</h2>

      <form onSubmit={handleAllocate}>
        <label>Select Student</label>
        <br />

        <select
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        >
          <option value="">Choose Student</option>

          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.rollNumber} - {student.fullName}
            </option>
          ))}
        </select>

        <br />
        <br />

        <label>Select Subject</label>
        <br />

        <select
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          required
        >
          <option value="">Choose Subject</option>

          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.subjectCode} - {subject.subjectName}
            </option>
          ))}
        </select>

        <br />
        <br />

        <button
          type="submit"
          disabled={students.length === 0 || subjects.length === 0}
        >
          Allocate Subject
        </button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      <h2>Allocated Subjects</h2>

      {allocations.length === 0 ? (
        <p>No subject allocations found.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Allocation ID</th>
              <th>Student</th>
              <th>Subject</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {allocations.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>
                  {item.student
                    ? `${item.student.rollNumber} - ${item.student.fullName}`
                    : "Student"}
                </td>
                <td>
                  {item.subject
                    ? `${item.subject.subjectCode} - ${item.subject.subjectName}`
                    : "Subject"}
                </td>
                <td>
                  <button onClick={() => handleRemove(item.id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentSubjectAllocation;
