import React, { useEffect, useState } from "react";
import API from "../api";
import './Dashboard.css';


const Dashboard = () => {
  const [stats, setStats] = useState({ employees: 0, tasks: 0, pending: 0, completed: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const { data } = await API.get("/tasks/stats");
      setStats(data);
    };
    fetchStats();
  }, []);

  return (
    <div>
  <h2>Admin Dashboard</h2>
  <div className="dashboard-cards">
    <div className="card">Total Employees: {stats.employees}</div>
    <div className="card">Total Tasks: {stats.tasks}</div>
    <div className="card">Pending Tasks: {stats.pending}</div>
    <div className="card">Completed Tasks: {stats.completed}</div>
  </div>
</div>
  );
};

export default Dashboard;
