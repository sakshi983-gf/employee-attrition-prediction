import { useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/api";
import "../styles/employee.css";

function Prediction() {
  const [form, setForm] = useState({
    Age: "",
    BusinessTravel: "Travel_Rarely",
    DailyRate: 800,
    Department: "Sales",
    DistanceFromHome: "",
    Education: "",
    EducationField: "Marketing",
    EnvironmentSatisfaction: "",
    Gender: "Female",
    HourlyRate: 60,
    JobInvolvement: 3,
    JobLevel: 2,
    JobRole: "Sales Executive",
    JobSatisfaction: "",
    MaritalStatus: "Single",
    MonthlyIncome: "",
    MonthlyRate: 12000,
    NumCompaniesWorked: "",
    OverTime: "Yes",
    PercentSalaryHike: "",
    PerformanceRating: 3,
    RelationshipSatisfaction: "",
    StockOptionLevel: "",
    TotalWorkingYears: "",
    TrainingTimesLastYear: "",
    WorkLifeBalance: "",
    YearsAtCompany: "",
    YearsInCurrentRole: "",
    YearsSinceLastPromotion: "",
    YearsWithCurrManager: "",
  });

  const [result, setResult] = useState(null);
  const [bulkSummary, setBulkSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bulkLoading, setBulkLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const predict = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await API.post("/prediction/predict", form);
      setResult(res.data.result);
    } catch (err) {
      alert(err.response?.data?.error || "Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  const runBulkPrediction = async () => {
    try {
      setBulkLoading(true);
      const res = await API.post("/prediction/bulk-predict");
      setBulkSummary(res.data.summary);
      alert("Bulk prediction completed");
    } catch (err) {
      alert(err.response?.data?.error || "Bulk prediction failed");
    } finally {
      setBulkLoading(false);
    }
  };

  const numberFields = [
    "DistanceFromHome",
    "NumCompaniesWorked",
    "PercentSalaryHike",
    "TotalWorkingYears",
    "TrainingTimesLastYear",
    "YearsInCurrentRole",
    "YearsSinceLastPromotion",
    "YearsWithCurrManager",
  ];

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <h1 className="page-title">Employee Attrition Prediction</h1>
        <p className="page-subtitle">
          Predict attrition for a single employee or run prediction for all employee records.
        </p>

        <div className="bulk-card">
          <div>
            <h2>Bulk Employee Prediction</h2>
            <p>Run attrition prediction for all employees in the system.</p>
          </div>

          <button onClick={runBulkPrediction} disabled={bulkLoading}>
            {bulkLoading ? "Running..." : "Predict All Employees"}
          </button>
        </div>

        {bulkSummary && (
          <div className="bulk-summary-grid">
            <div><p>Total Employees</p><h3>{bulkSummary.total_employees}</h3></div>
            <div><p>Predicted Yes</p><h3>{bulkSummary.predicted_yes}</h3></div>
            <div><p>Predicted No</p><h3>{bulkSummary.predicted_no}</h3></div>
            <div><p>High Risk</p><h3>{bulkSummary.high_risk}</h3></div>
            <div><p>Medium Risk</p><h3>{bulkSummary.medium_risk}</h3></div>
            <div><p>Low Risk</p><h3>{bulkSummary.low_risk}</h3></div>
          </div>
        )}

        <div className="prediction-layout">
          <form className="prediction-form-card" onSubmit={predict}>
            <h2>Single Employee Prediction</h2>

            <div className="form-grid two">
              <div className="form-control">
                <label>Age</label>
                <input type="number" name="Age" value={form.Age} onChange={handleChange} required />
              </div>

              <div className="form-control">
                <label>Department</label>
                <select name="Department" value={form.Department} onChange={handleChange}>
                  <option value="Sales">Sales</option>
                  <option value="Research & Development">Research & Development</option>
                  <option value="Human Resources">Human Resources</option>
                </select>
              </div>

              <div className="form-control">
                <label>Job Role</label>
                <select name="JobRole" value={form.JobRole} onChange={handleChange}>
                  <option value="Sales Executive">Sales Executive</option>
                  <option value="Research Scientist">Research Scientist</option>
                  <option value="Laboratory Technician">Laboratory Technician</option>
                  <option value="Manufacturing Director">Manufacturing Director</option>
                  <option value="Healthcare Representative">Healthcare Representative</option>
                  <option value="Manager">Manager</option>
                  <option value="Sales Representative">Sales Representative</option>
                  <option value="Research Director">Research Director</option>
                  <option value="Human Resources">Human Resources</option>
                </select>
              </div>

              <div className="form-control">
                <label>Overtime</label>
                <select name="OverTime" value={form.OverTime} onChange={handleChange}>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="form-control">
                <label>Monthly Income</label>
                <input type="number" name="MonthlyIncome" value={form.MonthlyIncome} onChange={handleChange} required />
              </div>

              <div className="form-control">
                <label>Job Satisfaction</label>
                <select name="JobSatisfaction" value={form.JobSatisfaction} onChange={handleChange} required>
                  <option value="">Select Job Satisfaction</option>
                  <option value="1">Low</option>
                  <option value="2">Medium</option>
                  <option value="3">High</option>
                  <option value="4">Very High</option>
                </select>
              </div>

              <div className="form-control">
                <label>Environment Satisfaction</label>
                <select name="EnvironmentSatisfaction" value={form.EnvironmentSatisfaction} onChange={handleChange} required>
                  <option value="">Select Environment Satisfaction</option>
                  <option value="1">Low</option>
                  <option value="2">Medium</option>
                  <option value="3">High</option>
                  <option value="4">Very High</option>
                </select>
              </div>

              <div className="form-control">
                <label>Years At Company</label>
                <input type="number" name="YearsAtCompany" value={form.YearsAtCompany} onChange={handleChange} required />
              </div>
            </div>

            <div className="advanced-box">
              <h3>Additional Employee Information</h3>

              <div className="form-grid two">
                {numberFields.map((field) => (
                  <div className="form-control" key={field}>
                    <label>{field}</label>
                    <input
                      type="number"
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      required
                    />
                  </div>
                ))}

                <div className="form-control">
                  <label>Education</label>
                  <select name="Education" value={form.Education} onChange={handleChange} required>
                    <option value="">Select Education</option>
                    <option value="1">Below College</option>
                    <option value="2">College</option>
                    <option value="3">Bachelor</option>
                    <option value="4">Master</option>
                    <option value="5">Doctor</option>
                  </select>
                </div>

                <div className="form-control">
                  <label>Relationship Satisfaction</label>
                  <select
                    name="RelationshipSatisfaction"
                    value={form.RelationshipSatisfaction}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Relationship Satisfaction</option>
                    <option value="1">Low</option>
                    <option value="2">Medium</option>
                    <option value="3">High</option>
                    <option value="4">Very High</option>
                  </select>
                </div>

                <div className="form-control">
                  <label>Stock Option Level</label>
                  <select name="StockOptionLevel" value={form.StockOptionLevel} onChange={handleChange} required>
                    <option value="">Select Stock Option</option>
                    <option value="0">None</option>
                    <option value="1">Basic</option>
                    <option value="2">Medium</option>
                    <option value="3">High</option>
                  </select>
                </div>

                <div className="form-control">
                  <label>Work Life Balance</label>
                  <select name="WorkLifeBalance" value={form.WorkLifeBalance} onChange={handleChange} required>
                    <option value="">Select Work-Life Balance</option>
                    <option value="1">Bad</option>
                    <option value="2">Good</option>
                    <option value="3">Better</option>
                    <option value="4">Best</option>
                  </select>
                </div>
              </div>
            </div>

            <button className="save-btn" type="submit" disabled={loading}>
              {loading ? "Predicting..." : "Predict Attrition"}
            </button>
          </form>

          <div className="prediction-result-card">
            <h2>Prediction Result</h2>

            {!result ? (
              <p className="empty-result">
                Fill employee details and click Predict Attrition.
              </p>
            ) : (
              <>
                <div className={`risk-box ${result.risk_level.toLowerCase()}`}>
                  <p>Prediction</p>
                  <h1>{result.prediction === "Yes" ? "Likely to Leave" : "Likely to Stay"}</h1>
                  <span>{result.risk_level} Risk</span>
                </div>

                <div className="probability-box">
                  <p>Attrition Probability</p>
                  <h2>{result.probability}%</h2>
                  <div className="progress-bar">
                    <div style={{ width: `${result.probability}%` }}></div>
                  </div>
                </div>

                <div className="reason-box">
                  <h3>Top Reasons</h3>
                  {result.top_reasons.map((reason, index) => (
                    <p key={index}>• {reason}</p>
                  ))}
                </div>

                <div className="reason-box">
                  <h3>Recommendations</h3>
                  {result.recommendations.map((rec, index) => (
                    <p key={index}>• {rec}</p>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Prediction;