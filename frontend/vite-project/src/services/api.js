import axios from "axios";

// Backend API connection
const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Student APIs
export const getAllStudents = () => {
  return api.get("/students");
};

export const addStudent = (studentData) => {
  return api.post("/students", studentData);
};

export const getStudentById = (id) => {
  return api.get(`/students/${id}`);
};

export const updateStudent = (id, studentData) => {
  return api.put(`/students/${id}`, studentData);
};

export const deleteStudent = (id) => {
  return api.delete(`/students/${id}`);
};

export default api;
