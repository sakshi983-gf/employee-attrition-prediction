import { useEffect, useState } from "react";
import { Bar, Doughnut, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import Sidebar from "../components/Sidebar";
import API from "../api/api";
import "../styles/analytics.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

function Analytics() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees/");
      setEmployees(res.data);
    } catch (err) {
      console.log("Analytics fetch error:", err);
    }
  };

  const chartColors = [
    "#2563eb",
    "#22c55e",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
    "#ec4899",
    "#14b8a6",
    "#f97316",
  ];

  const countBy = (field) => {
    const result = {};
    employees.forEach((emp) => {
      const key = emp[field] || "Unknown";
      result[key] = (result[key] || 0) + 1;
    });
    return result;
  };

  const makeChartData = (dataObj, label) => ({
    labels: Object.keys(dataObj),
    datasets: [
      {
        label,
        data: Object.values(dataObj),
        backgroundColor: chartColors,
        borderColor: chartColors,
        borderWidth: 1,
      },
    ],
  });

  const riskData = countBy("risk_level");
  const departmentData = countBy("department");
  const overtimeData = countBy("overtime");
  const jobRoleData = countBy("job_role");

  const salaryGroups = {
    "Below 3000": 0,
    "3000 - 7000": 0,
    "7000 - 12000": 0,
    "Above 12000": 0,
  };

  employees.forEach((emp) => {
    const income = Number(emp.monthly_income || 0);

    if (income < 3000) salaryGroups["Below 3000"] += 1;
    else if (income <= 7000) salaryGroups["3000 - 7000"] += 1;
    else if (income <= 12000) salaryGroups["7000 - 12000"] += 1;
    else salaryGroups["Above 12000"] += 1;
  });

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">
          Visual insights into employee attrition risk and HR patterns.
        </p>

        <div className="analytics-grid">
          <div className="chart-card">
            <h2>Risk Distribution</h2>
            <Doughnut data={makeChartData(riskData, "Employees")} />
          </div>

          <div className="chart-card">
            <h2>Attrition by Department</h2>
            <Bar data={makeChartData(departmentData, "Employees")} />
          </div>

          <div className="chart-card">
            <h2>Overtime Analysis</h2>
            <Pie data={makeChartData(overtimeData, "Employees")} />
          </div>

          <div className="chart-card">
            <h2>Salary Distribution</h2>
            <Bar data={makeChartData(salaryGroups, "Employees")} />
          </div>
        </div>

        <div className="chart-card full-width">
          <h2>Job Role Distribution</h2>
          <Bar data={makeChartData(jobRoleData, "Employees")} />
        </div>
      </main>
    </div>
  );
}

export default Analytics;