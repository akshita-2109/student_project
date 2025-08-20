import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function UpdateStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });


  useEffect(() => {
    axios.get(`http://localhost:8080/students/${id}`)
      .then(response => setStudent(response.data))
      .catch(error => console.error(error));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:8080/students/${id}`, student)
      .then(() => navigate("/"))
      .catch(error => console.error(error));
  };

  return (
    <div className="container mt-3">
      <h2>Update Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name:</label>
          <input 
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <label>Email:</label>
          <input 
            type="email"
            name="email"
            value={student.email}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <label>Course:</label>
          <input 
            type="text"
            name="course"
            value={student.course}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <button className="btn btn-success" type="submit">Update</button>
      </form>
    </div>
  );
}

export default UpdateStudent;
