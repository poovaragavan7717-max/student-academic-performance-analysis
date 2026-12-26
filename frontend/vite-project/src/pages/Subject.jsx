import React, { useEffect, useState } from "react";
import api from "../services/api";

function Subject() {
  const [subjects, setSubjects] = useState([]);
  const [semesters, setSemesters] = useState([]);

  const [subject, setSubject] = useState({
    subjectCode: "",
    subjectName: "",
    maximumMarks: 100,
    credits: 3,
    semesterId: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const semesterResponse = await api.get("/semesters");
      const subjectResponse = await api.get("/subjects");

      setSemesters(semesterResponse.data);
      setSubjects(subjectResponse.data);
    } catch (err) {
      setError("Unable to load subjects or semesters.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setSubject({
      ...subject,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const selectedSemester = semesters.find(
        (item) => item.id === Number(subject.semesterId),
      );

      if (!selectedSemester) {
        setError("Please select a valid semester.");
        return;
      }

      const subjectData = {
        subjectCode: subject.subjectCode,
        subjectName: subject.subjectName,
        maximumMarks: Number(subject.maximumMarks),
        credits: Number(subject.credits),
        semester: {
          id: Number(subject.semesterId),
        },
      };

      await api.post("/subjects", subjectData);

      setMessage("Subject created successfully!");

      setSubject({
        subjectCode: "",
        subjectName: "",
        maximumMarks: 100,
        credits: 3,
        semesterId: "",
      });

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create subject. Check the details.",
      );
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Subject Management</h1>
      <p>Create and manage semester-wise subjects.</p>

      <h2>Add New Subject</h2>

      <form onSubmit={handleSubmit}>
        <label>Subject Code</label>
        <br />
        <input
          type="text"
          name="subjectCode"
          placeholder="Example: CS101"
          value={subject.subjectCode}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Subject Name</label>
        <br />
        <input
          type="text"
          name="subjectName"
          placeholder="Enter subject name"
          value={subject.subjectName}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Maximum Marks</label>
        <br />
        <input
          type="number"
          name="maximumMarks"
          min="1"
          value={subject.maximumMarks}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Credits</label>
        <br />
        <input
          type="number"
          name="credits"
          min="1"
          value={subject.credits}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Select Semester</label>
        <br />
        <select
          name="semesterId"
          value={subject.semesterId}
          onChange={handleChange}
          required
        >
          <option value="">Choose Semester</option>

          {semesters.map((item) => (
            <option key={item.id} value={item.id}>
              Semester {item.semesterNumber} - {item.academicYear}
            </option>
          ))}
        </select>

        <br />
        <br />

        <button type="submit" disabled={semesters.length === 0}>
          Save Subject
        </button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      <h2>Subject List</h2>

      {subjects.length === 0 ? (
        <p>No subjects created yet.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Subject Code</th>
              <th>Subject Name</th>
              <th>Maximum Marks</th>
              <th>Credits</th>
              <th>Semester</th>
            </tr>
          </thead>

          <tbody>
            {subjects.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.subjectCode}</td>
                <td>{item.subjectName}</td>
                <td>{item.maximumMarks}</td>
                <td>{item.credits}</td>
                <td>
                  {item.semester
                    ? `Semester ${item.semester.semesterNumber}`
                    : "Not assigned"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Subject;
