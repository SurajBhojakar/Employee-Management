import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/employee")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));
  }, []);

  const deleteEmployee = (id) => {
    axios
      .delete(`http://localhost:8080/api/employee/${id}`)
      .then(() => {
        setEmployees(employees.filter((emp) => emp.id !== id));
        toast.success("Employee deleted successfully");
      })
      .catch(() => toast.error("Failed to delete employee"));
  };

  // Pagination Logic
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const currentRecords = employees.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(employees.length / recordsPerPage);
  const pageNumbers = [...Array(totalPages).keys()].map((n) => n + 1);

  return (
    <div>
      <h3 className="mb-3">List of Employees</h3>

      <Link to="/add" className="btn btn-primary mb-3">
        Add Employee
      </Link>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Employee Id</th>
            <th>Employee First Name</th>
            <th>Employee Last Name</th>
            <th>Employee Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {currentRecords.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>

              {/* Support both firstname & firstName */}
              <td>{emp.firstname || emp.firstName || "—"}</td>
              <td>{emp.lastname || emp.lastName || "—"}</td>

              <td>{emp.email}</td>

              <td>
                <button
                  onClick={() => navigate(`/edit/${emp.id}`)}
                  className="btn btn-info btn-sm"
                >
                  Update
                </button>
                &nbsp;
                <button
                  onClick={() => deleteEmployee(emp.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination controls */}
      <div className="d-flex justify-content-center">
        <nav>
          <ul className="pagination">

            <li
              className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
            >
              <span className="page-link">Previous</span>
            </li>

            {pageNumbers.map((num) => (
              <li
                key={num}
                className={`page-item ${currentPage === num ? "active" : ""}`}
                onClick={() => setCurrentPage(num)}
              >
                <span className="page-link">{num}</span>
              </li>
            ))}

            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
              onClick={() =>
                currentPage < totalPages && setCurrentPage(currentPage + 1)
              }
            >
              <span className="page-link">Next</span>
            </li>

          </ul>
        </nav>
      </div>
    </div>
  );
}

export default EmployeeList;
