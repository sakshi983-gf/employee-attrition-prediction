import { useEffect, useState } from "react";
import {
  FaUsers,
  FaExclamationTriangle,
  FaChartLine,
  FaBrain,
} from "react-icons/fa";
import API from "../api/api";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import "../styles/dashboard.css";

function Dashboard() {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees/");
      setEmployees(res.data);
    } catch (err) {
      console.log("Dashboard fetch error:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const totalEmployees = employees.length;

  const highRisk = employees.filter((emp) => emp.risk_level === "High").length;
  const mediumRisk = employees.filter((emp) => emp.risk_level === "Medium").length;
  const lowRisk = employees.filter((emp) => emp.risk_level === "Low").length;

  const predictedYes = employees.filter((emp) => emp.prediction === "Yes").length;

  const attritionRate =
    totalEmployees > 0 ? ((predictedYes / totalEmployees) * 100).toFixed(1) : 0;

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">
            Live overview of employee attrition risk and HR analytics.
        </p>
        <div className="stats-grid">
          <StatCard
            title="Total Employees"
            value={totalEmployees}
            icon={<FaUsers />}
            note="Employees in the system"
          />

          <StatCard
            title="High Risk"
            value={highRisk}
            icon={<FaExclamationTriangle />}
            note="Employees likely to leave"
          />

          <StatCard
            title="Attrition Rate"
            value={`${attritionRate}%`}
            icon={<FaChartLine />}
            note="Predicted attrition rate"
          />

        </div>

        <div className="stats-grid small">
          <StatCard
            title="Medium Risk"
            value={mediumRisk}
            icon={<FaChartLine />}
            note="Moderate attrition risk"
          />

          <StatCard
            title="Low Risk"
            value={lowRisk}
            icon={<FaUsers />}
            note="Stable employees"
          />

          <StatCard
            title="Predicted Yes"
            value={predictedYes}
            icon={<FaExclamationTriangle />}
            note="Likely to leave"
          />

          <StatCard
            title="Predicted No"
            value={totalEmployees - predictedYes}
            icon={<FaUsers />}
            note="Likely to stay"
          />
        </div>

        <div className="dashboard-panel">
          <h2>Recent Employees</h2>

          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Emp No</th>
                <th>Department</th>
                <th>Job Role</th>
                <th>Prediction</th>
                <th>Probability</th>
                <th>Risk</th>
                
              </tr>
            </thead>

            <tbody>
              {employees.slice(0, 8).map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.employee_number}</td>
                  <td>{emp.department}</td>
                  <td>{emp.job_role}</td>
                  <td>{emp.prediction || "Not Predicted"}</td>
                  <td>
                    {emp.prediction_probability
                      ? `${emp.prediction_probability}%`
                      : "-"}
                  </td>
                  <td>{emp.risk_level || "Pending"}</td>
                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;