import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ActiveTasks from "./pages/ActiveTasks";
import CompletedTasks from "./pages/CompletedTasks";
import About from "./pages/About";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    document.title = `Tasks: ${tasks.length}`;
  }, [tasks]);

  function addTask(taskText, priority) {
    const newTask = {
      id: Date.now(),
      text: taskText,
      priority: priority,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleComplete(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function clearCompletedTasks() {
    setTasks(tasks.filter((task) => !task.completed));
  }

  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                onAddTask={addTask}
                onDeleteTask={deleteTask}
                onToggleComplete={toggleComplete}
                onClearCompleted={clearCompletedTasks}
              />
            }
          />

          <Route
            path="/active"
            element={
              <ActiveTasks
                tasks={tasks}
                onDeleteTask={deleteTask}
                onToggleComplete={toggleComplete}
              />
            }
          />

          <Route
            path="/completed"
            element={
              <CompletedTasks
                tasks={tasks}
                onDeleteTask={deleteTask}
                onToggleComplete={toggleComplete}
                onClearCompleted={clearCompletedTasks}
              />
            }
          />

          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;