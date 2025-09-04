import React, { useEffect, useState } from "react";
import API from "../api";
import { toast } from "react-toastify";
import EmployeeForm from "../components/EmployeeForm";

const Employees = () => {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    const { data } = await API.get("/employees");
    setEmployees(data);
  };

  const addEmployee = async (emp) => {
    try {
      await API.post("/employees", emp);
      toast.success("Employee added");
      fetchEmployees();
    } catch {
      toast.error("Failed to add employee");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div>
      <h2>Employees</h2>
      <EmployeeForm onSubmit={addEmployee} />
      {employees.map((emp) => (
        <div key={emp._id} className="card">
          {emp.name} - {emp.department} ({emp.status})
        </div>
      ))}
    </div>
  );
};

export default Employees;
