import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddEmployee() {
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    axios
      .post("http://localhost:8080/api/employee", employee)
      .then((res) => {
        toast.success("Employee added successfully 🎉");
        setLoading(false);

        // Clear form
        setEmployee({ firstName: "", lastName: "", email: "" });

        // Redirect after delay
        setTimeout(() => navigate("/"), 1500);
      })
      .catch((err) => {
        toast.error("Failed to add employee ❌");
        console.error("Error adding employee:", err);
        setLoading(false);
      });
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h3 className="text-center">Add Employee</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>First Name</label>
          <input
            className="form-control"
            name="firstName"
            value={employee.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Last Name</label>
          <input
            className="form-control"
            name="lastName"
            value={employee.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input
            className="form-control"
            name="email"
            type="email"
            value={employee.email}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success" disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
