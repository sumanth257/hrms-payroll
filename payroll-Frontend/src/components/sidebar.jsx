import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>Payroll</h2>

      <Link to="/dashboard">Dashboard</Link>

      <Link to="/employees">Employees</Link>

      <Link to="/payroll">Payroll</Link>

      <Link to="/payslip">Payslip</Link>

      <Link to="/">Logout</Link>

    </div>
  );
}

export default Sidebar;