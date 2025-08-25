import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Load from localStorage or use defaults
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks-plus-tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("tasks-plus-projects");
    return saved ? JSON.parse(saved) : [];
  });
  const [taskInput, setTaskInput] = useState("");
  const [currentProjectIndex, setCurrentProjectIndex] = useState(() => {
    const saved = localStorage.getItem("tasks-plus-currentProjectIndex");
    return saved !== null ? JSON.parse(saved) : null;
  });
  const [projectName, setProjectName] = useState("");
  const [showProjects, setShowProjects] = useState(() => {
    const saved = localStorage.getItem("tasks-plus-showProjects");
    return saved !== null ? JSON.parse(saved) : false;
  });

  // Save to localStorage whenever tasks/projects/etc change
  useEffect(() => {
    localStorage.setItem("tasks-plus-tasks", JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    localStorage.setItem("tasks-plus-projects", JSON.stringify(projects));
  }, [projects]);
  useEffect(() => {
    localStorage.setItem("tasks-plus-currentProjectIndex", JSON.stringify(currentProjectIndex));
  }, [currentProjectIndex]);
  useEffect(() => {
    localStorage.setItem("tasks-plus-showProjects", JSON.stringify(showProjects));
  }, [showProjects]);

  // Add new task
  const addTask = () => {
    if (taskInput.trim() === "") return;
    setTasks([...tasks, { text: taskInput, done: false }]);
    setTaskInput("");
  };

  // Toggle task done
  const toggleTask = (idx) => {
    const newTasks = [...tasks];
    newTasks[idx].done = !newTasks[idx].done;
    setTasks(newTasks);
  };

  // Delete a task
  const deleteTask = (idx) => {
    setTasks(tasks.filter((_, i) => i !== idx));
  };

  // Add new project (optional)
  const addProject = () => {
    if (projectName.trim() === "") return;
    setProjects([...projects, { name: projectName, text: "", deadline: "" }]);
    setProjectName("");
    setCurrentProjectIndex(projects.length);
  };

  // Delete a project
  const deleteProject = (idx) => {
    setProjects(projects.filter((_, i) => i !== idx));
    if (currentProjectIndex === idx) {
      setCurrentProjectIndex(null);
    } else if (currentProjectIndex > idx) {
      setCurrentProjectIndex(currentProjectIndex - 1);
    }
  };

  // Update project field (name, text, deadline)
  const updateProjectField = (field, value) => {
    const newProjects = [...projects];
    newProjects[currentProjectIndex][field] = value;
    setProjects(newProjects);
  };

  return (
    <div className="app">
      <h1>Task Manager</h1>

      {/* Main Task List */}
      <div className="tasks">
        <h2>Tasks</h2>
        <input
          type="text"
          placeholder="Add a new task"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />
        <button onClick={addTask}>Add Task</button>
        <ul>
          {tasks.map((task, idx) => (
            <li key={idx} className={task.done ? "done" : ""}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(idx)}
                />
                {task.text}
              </label>
              <button
                className="delete-task"
                onClick={() => deleteTask(idx)}
                title="Delete task"
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Optional: Project Management */}
      <div className="project-toggle">
        <button onClick={() => setShowProjects(!showProjects)}>
          {showProjects ? "Hide Projects" : "Show Projects"}
        </button>
      </div>
      {showProjects && (
        <div className="project-section">
          <h2>Projects (optional)</h2>
          <input
            type="text"
            placeholder="New Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
          <button onClick={addProject}>Add Project</button>
          <div className="project-tabs">
            {projects.map((proj, i) => (
              <span key={i} style={{ display: "inline-block", marginRight: 5 }}>
                <button
                  className={currentProjectIndex === i ? "active" : ""}
                  onClick={() => setCurrentProjectIndex(i)}
                >
                  {proj.name}
                </button>
                <button
                  className="delete-project"
                  onClick={() => deleteProject(i)}
                  title="Delete project"
                  style={{ marginLeft: 2 }}
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
          {/* Current Project Details */}
          {currentProjectIndex !== null && (
            <div className="project">
              <h3>
                <input
                  type="text"
                  value={projects[currentProjectIndex].name}
                  onChange={e => updateProjectField("name", e.target.value)}
                  placeholder="Project Name"
                />
              </h3>
              <div className="project-text">
                <h4>Text</h4>
                <textarea
                  placeholder="Project notes or description..."
                  value={projects[currentProjectIndex].text}
                  onChange={e => updateProjectField("text", e.target.value)}
                />
              </div>
              <div className="deadline">
                <h4>Deadline</h4>
                <input
                  type="date"
                  value={projects[currentProjectIndex].deadline}
                  onChange={(e) => updateProjectField("deadline", e.target.value)}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
