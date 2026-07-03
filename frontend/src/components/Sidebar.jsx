import { NavLink, useNavigate } from "react-router-dom";
import {
  FaChartLine,
  FaUsers,
  FaUserPlus,
  FaBrain,
  FaChartPie,
  FaFilePdf,
  FaSignOutAlt,
} from "react-icons/fa";
import "../styles/sidebar.css";
import { FaRobot } from "react-icons/fa";
function Sidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">EA</div>
        <div>
          <h2>AttritionAI</h2>
          <p>HR Analytics</p>
        </div>
      </div>

      <div className="user-box">
        <div className="avatar">{user?.name?.charAt(0) || "A"}</div>
        <div>
          <h4>{user?.name || "Admin"}</h4>
          <p>{user?.role || "admin"}</p>
        </div>
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/dashboard">
          <FaChartLine /> Dashboard
        </NavLink>

        <NavLink to="/employees">
          <FaUsers /> Employees
        </NavLink>

        <NavLink to="/add-employee">
          <FaUserPlus /> Add Employee
        </NavLink>

        <NavLink to="/prediction">
          <FaBrain /> Prediction
        </NavLink>
        
        <NavLink to="/analytics">
          <FaChartPie /> Analytics
        </NavLink>

        <NavLink to="/reports">
          <FaFilePdf /> Reports
        </NavLink>
      </nav>

      <button className="logout-btn" onClick={logout}>
        <FaSignOutAlt /> Logout
      </button>
    </aside>
  );
}

export default Sidebar;