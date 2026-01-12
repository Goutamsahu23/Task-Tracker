import React from "react";
import TaskItem from "../TaskItem/TaskItem";
import "./TaskList.css";

const TaskList = ({ tasks, onToggleTask }) => {
  if (!tasks.length) {
    return <p className="emptyText">No tasks yet. Add your first task 👇</p>;
  }

  return (
    <div className="taskList">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggleTask} />
      ))}
    </div>
  );
};

export default TaskList;

