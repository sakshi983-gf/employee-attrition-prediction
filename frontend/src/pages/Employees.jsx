import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import Sidebar from "../components/Sidebar";
import API from "../api/api";
import "../styles/employee.css";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees/", {
        params: { search },
      });
      setEmployees(res.data);
    } catch (err) {
      console.log("Employee fetch error:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search]);

  const deleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      await API.delete(`/employees/${id}`);
      fetchEmployees();
    } catch {
      alert("Failed to delete employee");
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <div className="employee-header">
          <div>
            <h1 className="page-title">Employees</h1>
            <p className="page-subtitle">
              Manage employee records and attrition prediction results.
            </p>
          </div>

          <Link to="/add-employee" className="add-btn">
            <FaPlus /> Add Employee
          </Link>
        </div>

        <div className="filter-card">
          <input
            type="text"
            placeholder="Search employee number, department, job role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-card">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Emp No</th>
                <th>Age</th>
                <th>Department</th>
                <th>Job Role</th>
                <th>Income</th>
                <th>Prediction</th>
                <th>Probability</th>
                <th>Risk</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="9" className="empty-row">
                    No employees found
                  </td>
                </tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.employee_number}</td>
                    <td>{emp.age}</td>
                    <td>{emp.department}</td>
                    <td>{emp.job_role}</td>
                    <td>₹{emp.monthly_income}</td>

                    <td>
                      <span
                        className={
                          emp.prediction === "Yes"
                            ? "badge danger"
                            : emp.prediction === "No"
                            ? "badge success"
                            : "badge neutral"
                        }
                      >
                        {emp.prediction || "Not Predicted"}
                      </span>
                    </td>

                    <td>
                      {emp.prediction_probability
                        ? `${emp.prediction_probability}%`
                        : "-"}
                    </td>

                    <td>
                      <span
                        className={
                          emp.risk_level === "High"
                            ? "badge danger"
                            : emp.risk_level === "Medium"
                            ? "badge warning"
                            : emp.risk_level === "Low"
                            ? "badge success"
                            : "badge neutral"
                        }
                      >
                        {emp.risk_level || "Pending"}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <Link
                          to={`/employee-details/${emp.id}`}
                          className="view-btn"
                        >
                          <FaEye />
                        </Link>

                        <Link
                          to={`/edit-employee/${emp.id}`}
                          className="edit-btn"
                        >
                          <FaEdit />
                        </Link>

                        <button
                          className="delete-btn"
                          onClick={() => deleteEmployee(emp.id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default Employees;