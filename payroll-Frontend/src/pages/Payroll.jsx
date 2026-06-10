import React, { useState } from "react";
import axios from "axios";
import "./Payroll.css";

function Payroll() {

  const [formData, setFormData] = useState({
    employeeId: "",
    month: "",
    year: "",
    totalDays: "",
    leaveDays: ""
  });

  const [payrollData, setPayrollData] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const generatePayroll = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
  "http://localhost:8080/api/payroll",
  formData
);

console.log(response.data);

setPayrollData(response.data);

      alert("Payroll Generated Successfully");

    } catch (error) {

      console.error(error);

      alert("Error Generating Payroll");
    }
  };

  return (
    <div className="payroll-container">

      <div className="payroll-card">

        <h1>Payroll Management</h1>

        <form onSubmit={generatePayroll}>

          <div className="input-group">

            <input
              type="number"
              name="employeeId"
              placeholder="Employee ID"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="month"
              placeholder="Month"
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-group">

            <input
              type="number"
              name="year"
              placeholder="Year"
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="totalDays"
              placeholder="Total Days"
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-group">

            <input
              type="number"
              name="leaveDays"
              placeholder="Leave Days"
              onChange={handleChange}
              required
            />

          </div>

          <button type="submit">
            Generate Payroll
          </button>

        </form>

        {payrollData && (

         <div
  className="salary-card"
  style={{
    background: "yellow",
    minHeight: "500px",
    color: "black"
    
  }}
  
>

  <h2>Salary Summary</h2>

  <p>PF : {payrollData.pf}</p>
  <p>Tax : {payrollData.tax}</p>
  <p>Insurance : {payrollData.insurance}</p>
  <p>Net Salary : {payrollData.netSalary}</p>

  <table>

              <tbody>

                <tr>
                  <td>Gross Salary</td>
                  <td>₹ {payrollData.grossSalary}</td>
                </tr>

                <tr>
                  <td>PF</td>
                  <td>₹ {payrollData.pf}</td>
                </tr>

                <tr>
                  <td>Tax</td>
                  <td>₹ {payrollData.tax}</td>
                </tr>

                <tr>
                  <td>Insurance</td>
                  <td>₹ {payrollData.insurance}</td>
                </tr>

                <tr>
                  <td>Gratuity</td>
                  <td>₹ {payrollData.gratuity}</td>
                </tr>

                <tr>
                  <td>Leave Deduction</td>
                  <td>₹ {payrollData.leaveDeduction}</td>
                </tr>

                <tr>
                  <td>Total Deduction</td>
                  <td>₹ {payrollData.totalDeduction}</td>
                </tr>

                <tr className="net-salary">

                  <td>Net Salary</td>

                  <td>
                    ₹ {payrollData.netSalary}
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default Payroll;