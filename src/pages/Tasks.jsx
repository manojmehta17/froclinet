import React, { useEffect, useState } from "react";
import API from "../api";
import { toast } from "react-toastify";
import TaskForm from "../components/TaskForm";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);

  const fetchTasks = async () => {
    const { data } = await API.get("/tasks");
    setTasks(data);
  };

  const fetchEmployees = async () => {
    const { data } = await API.get("/employees");
    setEmployees(data);
  };

  const addTask = async (task) => {
    try {
      await API.post("/tasks", task);
      toast.success("Task added");
      fetchTasks();
    } catch {
      toast.error("Failed to add task");
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchEmployees();
  }, []);

  return (
    <div>
      <h2>Tasks</h2>
      <TaskForm onSubmit={addTask} employees={employees} />
      {tasks.map((task) => (
        <div key={task._id} className="card">
          {task.title} - {task.status} (Assigned to: {task.assignedEmployee?.name || "N/A"})
        </div>
      ))}
    </div>
  );
};

export default Tasks;
