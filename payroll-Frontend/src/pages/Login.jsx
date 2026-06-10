import "./Login.css";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    navigate("/dashboard");
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="left-panel">

          <img src={logo} alt="logo" className="logo" />

          <h1>Welcome to Payroll System</h1>

          <p>
            Manage Employees, Payroll Processing,
            Salary Calculations and Payslip Generation.
          </p>

        </div>

        <div className="right-panel">

          <h2>Login</h2>
        

<small>
Enter your credentials to continue
</small>

          <form onSubmit={handleLogin}>

            <input
              type="text"
              placeholder="Username"
              required
            />

            <input
              type="password"
              placeholder="Password"
              required
            />

            <button type="submit">
              LOGIN
            </button>
<div className="footer">
© 2026 Prominent Scientific Pvt Ltd
</div>
          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;