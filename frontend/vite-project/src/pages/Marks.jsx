import React, { useEffect, useState } from "react";
import api from "../services/api";

function Marks() {
  const [allocations, setAllocations] = useState([]);
  const [marksList, setMarksList] = useState([]);

  const [formData, setFormData] = useState({
    studentSubjectId: "",
    marksObtained: "",
    examType: "Internal 1",
    remarks: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [allocationResponse, marksResponse] = await Promise.all([
        api.get("/student-subjects"),
        api.get("/marks"),
      ]);

      setAllocations(allocationResponse.data);
      setMarksList(marksResponse.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load student allocations or marks.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const selectedAllocation = allocations.find(
    (item) => item.id === Number(formData.studentSubjectId),
  );

  // Find marks for the selected student, subject and exam type
  const existingMark = marksList.find(
    (item) =>
      item.studentSubject?.id === Number(formData.studentSubjectId) &&
      item.examType === formData.examType,
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!selectedAllocation) {
      setError("Please select a student and subject.");
      return;
    }

    const obtained = Number(formData.marksObtained);
    const maximum = Number(selectedAllocation.subject.maximumMarks);

    if (
      formData.marksObtained === "" ||
      !Number.isFinite(obtained) ||
      obtained < 0 ||
      obtained > maximum
    ) {
      setError(`Enter marks between 0 and ${maximum}.`);
      return;
    }

    const params = {
      marksObtained: obtained,
      examType: formData.examType,
      remarks: formData.remarks,
    };

    try {
      if (existingMark) {
        await api.put(`/marks/${existingMark.id}`, null, {
          params,
        });

        setMessage("Marks for this exam updated successfully!");
      } else {
        await api.post("/marks", null, {
          params: {
            studentSubjectId: Number(formData.studentSubjectId),
            ...params,
          },
        });

        setMessage("New exam marks saved successfully!");
      }

      setFormData({
        studentSubjectId: "",
        marksObtained: "",
        examType: "Internal 1",
        remarks: "",
      });

      await loadData();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Unable to save marks. Please check the details.",
      );
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Marks Management</h1>
      <p>Enter and update student examination marks.</p>

      <h2>Enter Student Marks</h2>

      <form onSubmit={handleSubmit}>
        <label>Select Student and Subject</label>
        <br />

        <select
          name="studentSubjectId"
          value={formData.studentSubjectId}
          onChange={handleChange}
          required
        >
          <option value="">Choose Student and Subject</option>

          {allocations.map((item) => (
            <option key={item.id} value={item.id}>
              {item.student?.rollNumber} - {item.student?.fullName}
              {" | "}
              {item.subject?.subjectCode} - {item.subject?.subjectName}
            </option>
          ))}
        </select>

        <br />
        <br />

        {selectedAllocation && (
          <p>Maximum Marks: {selectedAllocation.subject.maximumMarks}</p>
        )}

        <label>Marks Obtained</label>
        <br />

        <input
          type="number"
          name="marksObtained"
          min="0"
          max={selectedAllocation?.subject?.maximumMarks || 100}
          step="0.01"
          value={formData.marksObtained}
          onChange={handleChange}
          placeholder="Enter marks"
          required
        />

        <br />
        <br />

        <label>Exam Type</label>
        <br />

        <select
          name="examType"
          value={formData.examType}
          onChange={handleChange}
          required
        >
          <option value="Internal 1">Internal 1</option>
          <option value="Internal 2">Internal 2</option>
          <option value="Model Exam">Model Exam</option>
          <option value="Semester Exam">Semester Exam</option>
        </select>

        <br />

        {existingMark && (
          <p style={{ color: "blue" }}>
            This exam already has marks. Saving will update that record.
          </p>
        )}

        <br />

        <label>Remarks</label>
        <br />

        <textarea
          name="remarks"
          value={formData.remarks}
          onChange={handleChange}
          placeholder="Enter remarks (optional)"
          rows="3"
        />

        <br />
        <br />

        <button type="submit" disabled={allocations.length === 0}>
          {existingMark ? "Update Exam Marks" : "Save Exam Marks"}
        </button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      <h2>Student Marks List</h2>

      {marksList.length === 0 ? (
        <p>No marks entered yet.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Student</th>
              <th>Subject</th>
              <th>Exam Type</th>
              <th>Marks</th>
              <th>Maximum Marks</th>
              <th>Remarks</th>
            </tr>
          </thead>

          <tbody>
            {marksList.map((item) => (
              <tr key={item.id}>
                <td>{item.studentSubject?.student?.fullName || "Student"}</td>
                <td>
                  {item.studentSubject?.subject?.subjectName || "Subject"}
                </td>
                <td>{item.examType}</td>
                <td>{item.marksObtained}</td>
                <td>{item.studentSubject?.subject?.maximumMarks || 100}</td>
                <td>{item.remarks || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Marks;
