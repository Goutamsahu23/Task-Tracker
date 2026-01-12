import React, { useState } from "react";
import "./TaskForm.css";

const TaskForm = ({ onAddTask }) => {
  const [taskText, setTaskText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask(taskText);
    setTaskText("");
  };

  return (
    <form className="taskForm" onSubmit={handleSubmit}>
      <input
        className="taskInput"
        type="text"
        placeholder="Enter a new task..."
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />
      <button className="addBtn" type="submit">
        Add
      </button>
    </form>
  );
};

export default TaskForm;
