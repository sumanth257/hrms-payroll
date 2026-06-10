import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <div className="page">

      <Sidebar />

      <div className="content">

        <h1>Dashboard</h1>

        <div className="cards">

          <div className="card">
            Total Employees
            <h2>50</h2>
          </div>

          <div className="card">
            Payroll Processed
            <h2>₹5,00,000</h2>
          </div>

          <div className="card">
            Payslips
            <h2>50</h2>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;