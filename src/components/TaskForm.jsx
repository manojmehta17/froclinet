import React, { useState } from "react";

const TaskForm = ({ onSubmit, employees }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedEmployee: "",
    priority: "Medium",
    deadline: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
        setForm({
          title: "",
          description: "",
          assignedEmployee: "",
          priority: "Medium",
          deadline: "",
          status: "Pending",
        });
      }}
    >
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <select name="assignedEmployee" value={form.assignedEmployee} onChange={handleChange}>
        <option value="">Select Employee</option>
        {employees.map((emp) => (
          <option key={emp._id} value={emp._id}>{emp.name}</option>
        ))}
      </select>
      <select name="priority" value={form.priority} onChange={handleChange}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <input type="date" name="deadline" value={form.deadline} onChange={handleChange} />
      <select name="status" value={form.status} onChange={handleChange}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>
      <button type="submit">Save</button>
    </form>
  );
};

export default TaskForm;
