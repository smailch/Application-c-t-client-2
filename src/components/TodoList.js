import { useState } from "react";

function TodoList({ initialTasks }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("Haute");
  const [searchTerm, setSearchTerm] = useState("");

  const addTask = () => {
    if (newTaskName.trim() !== "") {
      setTasks([
        ...tasks,
        { name: newTaskName, priority: newTaskPriority, completed: false },
      ]);
      setNewTaskName("");
      setNewTaskPriority("Haute");
    }
  };

  const toggleTaskCompletion = (index) => {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <div>
      <h2>Todo List avec Priorités</h2>

      <div>
        <input
          type="text"
          placeholder="Rechercher une tâche"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div>
        <input
          type="text"
          placeholder="Nom de la tâche"
          value={newTaskName}
          onChange={(e) => setNewTaskName(e.target.value)}
        />
        <select
          value={newTaskPriority}
          onChange={(e) => setNewTaskPriority(e.target.value)}
        >
          <option value="Haute">Haute</option>
          <option value="Moyenne">Moyenne</option>
          <option value="Basse">Basse</option>
        </select>
        <button onClick={addTask}>Ajouter</button>
      </div>

      <ul>
        {filteredTasks.map((task, index) => (
          <li key={index}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.name} ({task.priority})
            </span>
            <button onClick={() => toggleTaskCompletion(index)}>
              {task.completed ? "Annuler" : "Terminer"}
            </button>
          </li>
        ))}
      </ul>

      <p>Total des tâches : {totalTasks}</p>
      <p>Tâches terminées : {completedTasks}</p>
    </div>
  );
}

export default TodoList;