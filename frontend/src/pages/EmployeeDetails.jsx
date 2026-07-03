import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../api/api";
import "../styles/employee.css";

function EmployeeDetails() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await API.get(`/employees/${id}`);
        setEmployee(res.data);
      } catch (err) {
        console.log("Employee details error:", err);
      }
    };

    fetchEmployee();
  }, [id]);

  if (!employee) {
    return (
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <h1 className="page-title">Employee Details</h1>
          <p>Loading employee details...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <h1 className="page-title">Employee #{employee.employee_number}</h1>
        <p className="page-subtitle">
          Complete employee profile and attrition prediction result.
        </p>

        <div className="details-grid">
          <div className="details-card">
            <h2>Personal Information</h2>
            <p><b>Age:</b> {employee.age}</p>
            <p><b>Gender:</b> {employee.gender}</p>
            <p><b>Marital Status:</b> {employee.marital_status}</p>
            <p><b>Education:</b> {employee.education}</p>
            <p><b>Education Field:</b> {employee.education_field}</p>
          </div>

          <div className="details-card">
            <h2>Job Information</h2>
            <p><b>Department:</b> {employee.department}</p>
            <p><b>Job Role:</b> {employee.job_role}</p>
            <p><b>Business Travel:</b> {employee.business_travel}</p>
            <p><b>Overtime:</b> {employee.overtime}</p>
            <p><b>Job Level:</b> {employee.job_level || "-"}</p>
          </div>

          <div className="details-card">
            <h2>Salary Information</h2>
            <p><b>Monthly Income:</b> ₹{employee.monthly_income}</p>
            <p><b>Monthly Rate:</b> ₹{employee.monthly_rate}</p>
            <p><b>Daily Rate:</b> ₹{employee.daily_rate || "-"}</p>
            <p><b>Hourly Rate:</b> ₹{employee.hourly_rate || "-"}</p>
            <p><b>Salary Hike:</b> {employee.percent_salary_hike}%</p>
          </div>

          <div className="details-card">
            <h2>Satisfaction Scores</h2>
            <p><b>Job Satisfaction:</b> {employee.job_satisfaction}</p>
            <p><b>Environment Satisfaction:</b> {employee.environment_satisfaction}</p>
            <p><b>Relationship Satisfaction:</b> {employee.relationship_satisfaction}</p>
            <p><b>Work Life Balance:</b> {employee.work_life_balance}</p>
            <p><b>Job Involvement:</b> {employee.job_involvement || "-"}</p>
          </div>

          <div className="details-card">
            <h2>Experience</h2>
            <p><b>Total Working Years:</b> {employee.total_working_years}</p>
            <p><b>Years at Company:</b> {employee.years_at_company}</p>
            <p><b>Years in Current Role:</b> {employee.years_in_current_role}</p>
            <p><b>Years Since Last Promotion:</b> {employee.years_since_last_promotion}</p>
            <p><b>Years With Current Manager:</b> {employee.years_with_curr_manager}</p>
          </div>

          <div className="details-card prediction-details-card">
            <h2>Prediction Result</h2>
            <p><b>Prediction:</b> {employee.prediction || "Not Predicted"}</p>
            <p><b>Probability:</b> {employee.prediction_probability || "-"}%</p>
            <p><b>Risk Level:</b> {employee.risk_level || "Pending"}</p>
            <p><b>Actual Attrition:</b> {employee.actual_attrition || "-"}</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default EmployeeDetails;