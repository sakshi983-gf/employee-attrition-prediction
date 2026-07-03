import { useEffect, useState } from "react";
import { FaDownload, FaFilePdf, FaFileCsv, FaUsers, FaExclamationTriangle, FaChartLine } from "react-icons/fa";
import Sidebar from "../components/Sidebar";
import API from "../api/api";
import "../styles/dashboard.css";
import "../styles/employee.css";

function Reports() {
  const [summary, setSummary] = useState(null);

  const fetchSummary = async () => {
    try {
      const res = await API.get("/reports/summary");
      setSummary(res.data);
    } catch (err) {
      console.log("Report summary error:", err);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const downloadPDF = () => {
    window.open("http://127.0.0.1:5000/api/reports/download-pdf", "_blank");
  };

  const downloadCSV = () => {
    window.open("http://127.0.0.1:5000/api/reports/download-csv", "_blank");
  };

  if (!summary) {
    return (
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <h1 className="page-title">Reports</h1>
          <p>Loading report...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <h1 className="page-title">Reports & Insights</h1>
        <p className="page-subtitle">
          Generate professional employee attrition reports and export prediction results.
        </p>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon"><FaUsers /></div>
            <div>
              <p>Total Employees</p>
              <h3>{summary.total_employees}</h3>
              <span>Employees in system</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><FaExclamationTriangle /></div>
            <div>
              <p>High Risk</p>
              <h3>{summary.high_risk}</h3>
              <span>Need HR attention</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><FaChartLine /></div>
            <div>
              <p>Attrition Rate</p>
              <h3>{summary.attrition_rate}%</h3>
              <span>Predicted attrition</span>
            </div>
          </div>
        </div>

        <div className="report-actions">
          <button onClick={downloadPDF}>
            <FaFilePdf /> Download PDF Report
          </button>

          <button onClick={downloadCSV}>
            <FaFileCsv /> Download CSV Report
          </button>
        </div>

        <div className="dashboard-panel">
          <h2>Department Summary</h2>

          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Employees</th>
              </tr>
            </thead>

            <tbody>
              {summary.department_summary.map((dept, index) => (
                <tr key={index}>
                  <td>{dept.department}</td>
                  <td>{dept.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="dashboard-panel" style={{ marginTop: "24px" }}>
          <h2>Top High-Risk Employees</h2>

          <table className="dashboard-table">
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
              </tr>
            </thead>

            <tbody>
              {summary.high_risk_employees.map((emp) => (
                <tr key={emp.employee_number}>
                  <td>{emp.employee_number}</td>
                  <td>{emp.age}</td>
                  <td>{emp.department}</td>
                  <td>{emp.job_role}</td>
                  <td>₹{emp.monthly_income}</td>
                  <td>{emp.prediction}</td>
                  <td>{emp.prediction_probability}%</td>
                  <td>
                    <span className="badge danger">{emp.risk_level}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default Reports;