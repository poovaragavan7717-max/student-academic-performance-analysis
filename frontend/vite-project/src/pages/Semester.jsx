import React, { useEffect, useState } from "react";
import api from "../services/api";

function Semester() {
  const [semesters, setSemesters] = useState([]);

  const [semester, setSemester] = useState({
    semesterNumber: "",
    academicYear: "",
    startDate: "",
    endDate: "",
    active: false,
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadSemesters = async () => {
    try {
      const response = await api.get("/semesters");
      setSemesters(response.data);
    } catch (err) {
      setError("Unable to load semesters.");
    }
  };

  useEffect(() => {
    loadSemesters();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSemester({
      ...semester,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await api.post("/semesters", {
        ...semester,
        semesterNumber: Number(semester.semesterNumber),
      });

      setMessage("Semester created successfully!");

      setSemester({
        semesterNumber: "",
        academicYear: "",
        startDate: "",
        endDate: "",
        active: false,
      });

      loadSemesters();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create semester. Check the details.",
      );
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Semester Management</h1>
      <p>Create and manage academic semesters.</p>

      <h2>Create New Semester</h2>

      <form onSubmit={handleSubmit}>
        <label>Semester Number</label>
        <br />
        <input
          type="number"
          name="semesterNumber"
          min="1"
          max="8"
          value={semester.semesterNumber}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Academic Year</label>
        <br />
        <input
          type="text"
          name="academicYear"
          placeholder="2026-2027"
          value={semester.academicYear}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Start Date</label>
        <br />
        <input
          type="date"
          name="startDate"
          value={semester.startDate}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>End Date</label>
        <br />
        <input
          type="date"
          name="endDate"
          value={semester.endDate}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>
          <input
            type="checkbox"
            name="active"
            checked={semester.active}
            onChange={handleChange}
          />
          Set as Active Semester
        </label>

        <br />
        <br />

        <button type="submit">Create Semester</button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      <h2>Semester List</h2>

      {semesters.length === 0 ? (
        <p>No semesters created yet.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Semester</th>
              <th>Academic Year</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {semesters.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.semesterNumber}</td>
                <td>{item.academicYear}</td>
                <td>{item.startDate}</td>
                <td>{item.endDate}</td>
                <td>{item.active ? "Active" : "Inactive"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Semester;
