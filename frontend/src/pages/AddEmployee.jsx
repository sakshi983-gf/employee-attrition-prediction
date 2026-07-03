import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import Sidebar from "../components/Sidebar";
import "../styles/employee.css";

function AddEmployee() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    employee_number: "",
    age: "",
    gender: "",
    marital_status: "",
    education: "",
    education_field: "",
    department: "",
    job_role: "",
    business_travel: "",
    overtime: "",
    monthly_income: "",
    monthly_rate: "",
    distance_from_home: "",
    num_companies_worked: "",
    percent_salary_hike: "",
    total_working_years: "",
    training_times_last_year: "",
    years_at_company: "",
    years_in_current_role: "",
    years_since_last_promotion: "",
    years_with_curr_manager: "",
    environment_satisfaction: "",
    job_satisfaction: "",
    relationship_satisfaction: "",
    work_life_balance: "",
    stock_option_level: "",
    performance_rating: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addEmployee = async (e) => {
    e.preventDefault();

    try {
      await API.post("/employees/", form);
      alert("Employee added successfully");
      navigate("/employees");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add employee");
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <h1 className="page-title">Add Employee</h1>
        <p className="page-subtitle">
          Add employee details for attrition prediction and HR analytics.
        </p>

        <form className="pro-form" onSubmit={addEmployee}>
          <section className="form-section">
            <h2>Personal Information</h2>

            <div className="form-grid">
              <div className="form-control">
                <label>Employee Number</label>
                <input
                  type="number"
                  name="employee_number"
                  value={form.employee_number}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Age</label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Gender</label>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div className="form-control">
                <label>Marital Status</label>
                <select
                  name="marital_status"
                  value={form.marital_status}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Status</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Divorced">Divorced</option>
                </select>
              </div>

              <div className="form-control">
                <label>Education</label>
                <select
                  name="education"
                  value={form.education}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Education</option>
                  <option value="1">Below College</option>
                  <option value="2">College</option>
                  <option value="3">Bachelor</option>
                  <option value="4">Master</option>
                  <option value="5">Doctor</option>
                </select>
              </div>

              <div className="form-control">
                <label>Education Field</label>
                <select
                  name="education_field"
                  value={form.education_field}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Field</option>
                  <option value="Life Sciences">Life Sciences</option>
                  <option value="Medical">Medical</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Technical Degree">Technical Degree</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>Employment Information</h2>

            <div className="form-grid">
              <div className="form-control">
                <label>Department</label>
                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  <option value="Sales">Sales</option>
                  <option value="Research & Development">
                    Research & Development
                  </option>
                  <option value="Human Resources">Human Resources</option>
                </select>
              </div>

              <div className="form-control">
                <label>Job Role</label>
                <select
                  name="job_role"
                  value={form.job_role}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Job Role</option>
                  <option value="Sales Executive">Sales Executive</option>
                  <option value="Research Scientist">Research Scientist</option>
                  <option value="Laboratory Technician">
                    Laboratory Technician
                  </option>
                  <option value="Manufacturing Director">
                    Manufacturing Director
                  </option>
                  <option value="Healthcare Representative">
                    Healthcare Representative
                  </option>
                  <option value="Manager">Manager</option>
                  <option value="Sales Representative">
                    Sales Representative
                  </option>
                  <option value="Research Director">Research Director</option>
                  <option value="Human Resources">Human Resources</option>
                </select>
              </div>

              <div className="form-control">
                <label>Business Travel</label>
                <select
                  name="business_travel"
                  value={form.business_travel}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Travel</option>
                  <option value="Travel_Rarely">Travel Rarely</option>
                  <option value="Travel_Frequently">Travel Frequently</option>
                  <option value="Non-Travel">Non Travel</option>
                </select>
              </div>

              <div className="form-control">
                <label>Overtime</label>
                <select
                  name="overtime"
                  value={form.overtime}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Overtime</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="form-control">
                <label>Distance From Home</label>
                <input
                  type="number"
                  name="distance_from_home"
                  value={form.distance_from_home}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Number of Companies Worked</label>
                <input
                  type="number"
                  name="num_companies_worked"
                  value={form.num_companies_worked}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>Salary & Experience</h2>

            <div className="form-grid">
              <div className="form-control">
                <label>Monthly Income</label>
                <input
                  type="number"
                  name="monthly_income"
                  value={form.monthly_income}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Monthly Rate</label>
                <input
                  type="number"
                  name="monthly_rate"
                  value={form.monthly_rate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Percent Salary Hike</label>
                <input
                  type="number"
                  name="percent_salary_hike"
                  value={form.percent_salary_hike}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Total Working Years</label>
                <input
                  type="number"
                  name="total_working_years"
                  value={form.total_working_years}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Training Times Last Year</label>
                <input
                  type="number"
                  name="training_times_last_year"
                  value={form.training_times_last_year}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Years at Company</label>
                <input
                  type="number"
                  name="years_at_company"
                  value={form.years_at_company}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Years in Current Role</label>
                <input
                  type="number"
                  name="years_in_current_role"
                  value={form.years_in_current_role}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Years Since Last Promotion</label>
                <input
                  type="number"
                  name="years_since_last_promotion"
                  value={form.years_since_last_promotion}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control">
                <label>Years With Current Manager</label>
                <input
                  type="number"
                  name="years_with_curr_manager"
                  value={form.years_with_curr_manager}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>Satisfaction & Performance</h2>

            <div className="form-grid">
              <div className="form-control">
                <label>Environment Satisfaction</label>
                <select
                  name="environment_satisfaction"
                  value={form.environment_satisfaction}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="1">Low</option>
                  <option value="2">Medium</option>
                  <option value="3">High</option>
                  <option value="4">Very High</option>
                </select>
              </div>

              <div className="form-control">
                <label>Job Satisfaction</label>
                <select
                  name="job_satisfaction"
                  value={form.job_satisfaction}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="1">Low</option>
                  <option value="2">Medium</option>
                  <option value="3">High</option>
                  <option value="4">Very High</option>
                </select>
              </div>

              <div className="form-control">
                <label>Relationship Satisfaction</label>
                <select
                  name="relationship_satisfaction"
                  value={form.relationship_satisfaction}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="1">Low</option>
                  <option value="2">Medium</option>
                  <option value="3">High</option>
                  <option value="4">Very High</option>
                </select>
              </div>

              <div className="form-control">
                <label>Work Life Balance</label>
                <select
                  name="work_life_balance"
                  value={form.work_life_balance}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="1">Bad</option>
                  <option value="2">Good</option>
                  <option value="3">Better</option>
                  <option value="4">Best</option>
                </select>
              </div>

              <div className="form-control">
                <label>Stock Option Level</label>
                <select
                  name="stock_option_level"
                  value={form.stock_option_level}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="0">None</option>
                  <option value="1">Basic</option>
                  <option value="2">Medium</option>
                  <option value="3">High</option>
                </select>
              </div>

              <div className="form-control">
                <label>Performance Rating</label>
                <select
                  name="performance_rating"
                  value={form.performance_rating}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="3">Excellent</option>
                  <option value="4">Outstanding</option>
                </select>
              </div>
            </div>
          </section>

          <button className="save-btn" type="submit">
            Save Employee
          </button>
        </form>
      </main>
    </div>
  );
}

export default AddEmployee;