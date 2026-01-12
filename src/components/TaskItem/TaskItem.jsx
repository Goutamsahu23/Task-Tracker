import React from "react";
import "./TaskItem.css";

const TaskItem = ({ task, onToggle }) => {
  return (
    <div className={`taskItem ${task.completed ? "completed" : ""}`}>
      <div className="left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <div className="taskInfo">
          <p className="taskText">{task.text}</p>
          <span className={`badge ${task.completed ? "done" : "pending"}`}>
            {task.completed ? "Completed" : "Pending"}
          </span>
        </div>
      </div>

      <button className="toggleBtn" onClick={() => onToggle(task.id)}>
        {task.completed ? "Mark Pending" : "Mark Completed"}
      </button>
    </div>
  );
};


export default TaskItem;
