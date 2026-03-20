import React, { useState } from "react";
import "./App.css";

// Task item component
const TaskItem = ({ task, onDelete }) => (
  <li style={{ margin: "8px 0" }}>
    {task}{" "}
    <button onClick={onDelete} style={{ marginLeft: "10px" }}>
      Delete
    </button>
  </li>
);

function App() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  const addTask = () => {
    const trimmedTask = task.trim();
    if (!trimmedTask) return;

    setTaskList((prevList) => [...prevList, trimmedTask]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTaskList((prevList) => prevList.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial" }} className="app-container">
      <h2>Dynamic List App</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Enter task"
        style={{ padding: "5px", width: "200px" }}
      />

      <button onClick={addTask} style={{ marginLeft: "10px", padding: "5px 10px" }}>
        Add
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {taskList.map((t, index) => (
          <TaskItem key={index} task={t} onDelete={() => deleteTask(index)} />
        ))}
      </ul>
    </div>
  );
}

export default App;