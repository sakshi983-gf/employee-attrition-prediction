import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";
import Sidebar from "../components/Sidebar";
import "../styles/employee.css";

function EditEmployee() {
  const { id } = useParams();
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

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await API.get(`/employees/${id}`);
        setForm({
          employee_number: res.data.employee_number || "",
          age: res.data.age || "",
          gender: res.data.gender || "",
          marital_status: res.data.marital_status || "",
          education: res.data.education || "",
          education_field: res.data.education_field || "",
          department: res.data.department || "",
          job_role: res.data.job_role || "",
          business_travel: res.data.business_travel || "",
          overtime: res.data.overtime || "",
          monthly_income: res.data.monthly_income || "",
          monthly_rate: res.data.monthly_rate || "",
          distance_from_home: res.data.distance_from_home || "",
          num_companies_worked: res.data.num_companies_worked || "",
          percent_salary_hike: res.data.percent_salary_hike || "",
          total_working_years: res.data.total_working_years || "",
          training_times_last_year: res.data.training_times_last_year || "",
          years_at_company: res.data.years_at_company || "",
          years_in_current_role: res.data.years_in_current_role || "",
          years_since_last_promotion: res.data.years_since_last_promotion || "",
          years_with_curr_manager: res.data.years_with_curr_manager || "",
          environment_satisfaction: res.data.environment_satisfaction || "",
          job_satisfaction: res.data.job_satisfaction || "",
          relationship_satisfaction: res.data.relationship_satisfaction || "",
          work_life_balance: res.data.work_life_balance || "",
          stock_option_level: res.data.stock_option_level ?? "",
          performance_rating: res.data.performance_rating || "",
        });
      } catch {
        alert("Failed to load employee");
      }
    };

    fetchEmployee();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateEmployee = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/employees/${id}`, form);
      alert("Employee updated successfully");
      navigate("/employees");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update employee");
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <h1 className="page-title">Edit Employee</h1>
        <p className="page-subtitle">
          Update employee details and HR attributes.
        </p>

        <form className="pro-form" onSubmit={updateEmployee}>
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
                <input type="number" name="age" value={form.age} onChange={handleChange} required />
              </div>

              <div className="form-control">
                <label>Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange} required>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div className="form-control">
                <label>Marital Status</label>
                <select name="marital_status" value={form.marital_status} onChange={handleChange} required>
                  <option value="">Select Status</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Divorced">Divorced</option>
                </select>
              </div>

              <div className="form-control">
                <label>Education</label>
                <select name="education" value={form.education} onChange={handleChange} required>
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
                <select name="education_field" value={form.education_field} onChange={handleChange} required>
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
                <select name="department" value={form.department} onChange={handleChange} required>
                  <option value="">Select Department</option>
                  <option value="Sales">Sales</option>
                  <option value="Research & Development">Research & Development</option>
                  <option value="Human Resources">Human Resources</option>
                </select>
              </div>

              <div className="form-control">
                <label>Job Role</label>
                <select name="job_role" value={form.job_role} onChange={handleChange} required>
                  <option value="">Select Job Role</option>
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
                <label>Business Travel</label>
                <select name="business_travel" value={form.business_travel} onChange={handleChange} required>
                  <option value="">Select Travel</option>
                  <option value="Travel_Rarely">Travel Rarely</option>
                  <option value="Travel_Frequently">Travel Frequently</option>
                  <option value="Non-Travel">Non Travel</option>
                </select>
              </div>

              <div className="form-control">
                <label>Overtime</label>
                <select name="overtime" value={form.overtime} onChange={handleChange} required>
                  <option value="">Select Overtime</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="form-control">
                <label>Distance From Home</label>
                <input type="number" name="distance_from_home" value={form.distance_from_home} onChange={handleChange} required />
              </div>

              <div className="form-control">
                <label>Number of Companies Worked</label>
                <input type="number" name="num_companies_worked" value={form.num_companies_worked} onChange={handleChange} required />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>Salary & Experience</h2>

            <div className="form-grid">
              {[
                ["Monthly Income", "monthly_income"],
                ["Monthly Rate", "monthly_rate"],
                ["Percent Salary Hike", "percent_salary_hike"],
                ["Total Working Years", "total_working_years"],
                ["Training Times Last Year", "training_times_last_year"],
                ["Years at Company", "years_at_company"],
                ["Years in Current Role", "years_in_current_role"],
                ["Years Since Last Promotion", "years_since_last_promotion"],
                ["Years With Current Manager", "years_with_curr_manager"],
              ].map(([label, name]) => (
                <div className="form-control" key={name}>
                  <label>{label}</label>
                  <input type="number" name={name} value={form[name]} onChange={handleChange} required />
                </div>
              ))}
            </div>
          </section>

          <section className="form-section">
            <h2>Satisfaction & Performance</h2>

            <div className="form-grid">
              {[
                ["Environment Satisfaction", "environment_satisfaction"],
                ["Job Satisfaction", "job_satisfaction"],
                ["Relationship Satisfaction", "relationship_satisfaction"],
              ].map(([label, name]) => (
                <div className="form-control" key={name}>
                  <label>{label}</label>
                  <select name={name} value={form[name]} onChange={handleChange} required>
                    <option value="">Select</option>
                    <option value="1">Low</option>
                    <option value="2">Medium</option>
                    <option value="3">High</option>
                    <option value="4">Very High</option>
                  </select>
                </div>
              ))}

              <div className="form-control">
                <label>Work Life Balance</label>
                <select name="work_life_balance" value={form.work_life_balance} onChange={handleChange} required>
                  <option value="">Select</option>
                  <option value="1">Bad</option>
                  <option value="2">Good</option>
                  <option value="3">Better</option>
                  <option value="4">Best</option>
                </select>
              </div>

              <div className="form-control">
                <label>Stock Option Level</label>
                <select name="stock_option_level" value={form.stock_option_level} onChange={handleChange} required>
                  <option value="">Select</option>
                  <option value="0">None</option>
                  <option value="1">Basic</option>
                  <option value="2">Medium</option>
                  <option value="3">High</option>
                </select>
              </div>

              <div className="form-control">
                <label>Performance Rating</label>
                <select name="performance_rating" value={form.performance_rating} onChange={handleChange} required>
                  <option value="">Select</option>
                  <option value="3">Excellent</option>
                  <option value="4">Outstanding</option>
                </select>
              </div>
            </div>
          </section>

          <button className="save-btn" type="submit">
            Update Employee
          </button>
        </form>
      </main>
    </div>
  );
}

export default EditEmployee;