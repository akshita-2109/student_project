// src/components/StudentList.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentList() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/students")
      .then((response) => response.json())
      .then((data) => setStudents(data))
      .catch((error) => console.error("Error fetching students:", error));
  }, []);

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/api/students/${id}`, {
      method: "DELETE",
    })
      .then(() => setStudents(students.filter((student) => student.id !== id)))
      .catch((error) => console.error("Error deleting student:", error));
  };

  return (
    <div>
      <h3>Students List</h3>
      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/add-student")}
      >
        + Add Student
      </button>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <button
                  className="btn btn-warning me-2"
                  onClick={() => navigate(`/update-student/${student.id}`)}
                >
                  Update
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
