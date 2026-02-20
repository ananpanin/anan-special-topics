import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

/*const API_URL = "http://localhost:5000/tasks";*/
const API_URL = "https://anan-special-topics.onrender.com/tasks";
function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("ไม่สามารถดึงข้อมูลได้:", err);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      const res = await axios.post(API_URL, { text: input });
      setTasks([res.data, ...tasks]);
      setInput("");
    } catch (err) {
      console.error("Add failed:", err);
    }
  };

  const toggleTask = async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`);
      setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="กรอกชื่องาน....."
        />
        <button type="submit">✚</button>
      </form>

      <div className="task-section">
        <h2>Active</h2>
        <ul>
          {activeTasks.map((task) => (
            <li key={task._id}>
              <span onClick={() => toggleTask(task._id)}>
                {task.text}
              </span>
              <button onClick={() => deleteTask(task._id)}>✖</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="task-section">
        <h2>Completed</h2>
        <ul>
          {completedTasks.map((task) => (
            <li key={task._id}>
              <span
                className="completed"
                onClick={() => toggleTask(task._id)}
              >
                {task.text}
              </span>
              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      {tasks.length === 0 && <p className="empty">ไม่มีรายการงานค้างอยู่</p>}
    </div>
  );
}

export default App;