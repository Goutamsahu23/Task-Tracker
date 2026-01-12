import React, { useEffect, useMemo, useState } from "react";
import TaskForm from "./components/TaskForm/TaskForm";
import TaskList from "./components/TaskList/TaskList";
import { loadTasks, saveTasks } from "./utils/storage";
import "./App.css";

const App = () => {
  const [tasks, setTasks] = useState(() => loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTask = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [tasks]);

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div>
            <h1> Task Tracker</h1>
            <p>add tasks, track progress</p>
          </div>
        </header>



        <div className="stats">
          <div className="statBox">
            <span className="statTitle">Total</span>
            <span className="statValue">{stats.total}</span>
          </div>
          <div className="statBox">
            <span className="statTitle">Pending</span>
            <span className="statValue">{stats.pending}</span>
          </div>
          <div className="statBox">
            <span className="statTitle">Completed</span>
            <span className="statValue">{stats.completed}</span>
          </div>
        </div>

        <TaskForm onAddTask={addTask} />
        <TaskList tasks={tasks} onToggleTask={toggleTask} />
      </div>
    </div>
  );
};

export default App;
