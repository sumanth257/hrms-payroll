import { useState } from "react";
import api from "../services/api";

function Employees() {

  const [employeeName, setEmployeeName] = useState("");

  const saveEmployee = async () => {

      await api.post("/employees", {

          employeeName
      });

      alert("Employee Saved");
  };

  return (

    <div className="container mt-4">

      <h2>Employees</h2>

      <input
        className="form-control"
        placeholder="Employee Name"
        onChange={(e) =>
            setEmployeeName(e.target.value)}
      />

      <button
        className="btn btn-primary mt-3"
        onClick={saveEmployee}>

        Save

      </button>

    </div>
  );
}

export default Employees;