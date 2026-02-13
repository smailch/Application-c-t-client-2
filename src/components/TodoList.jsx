import { useState } from "react";

function TodoList({ initialTasks }) {

  const [tasks, setTasks] = useState(initialTasks);
  const [name, setName] = useState("");
  const [priority, setPriority] = useState("Moyenne");
  const [search, setSearch] = useState("");

  const addTask = () => {
    if (name.trim() !== "") {
      setTasks([
        ...tasks,
        { name, priority, completed: false }
      ]);
      setName("");
    }
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const completedCount = tasks.filter(t => t.completed).length;

  const filteredTasks = tasks.filter(task =>
    task.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Nom tâche"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>Haute</option>
        <option>Moyenne</option>
        <option>Basse</option>
      </select>

      <button onClick={addTask}>Ajouter</button>

      <input
        placeholder="Rechercher"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredTasks.map((task, index) => (
          <li key={index}>
            {task.name} - {task.priority}
            <button onClick={() => toggleTask(index)}>
              {task.completed ? "Annuler" : "Terminé"}
            </button>
          </li>
        ))}
      </ul>

      <h4>Total: {tasks.length}</h4>
      <h4>Terminées: {completedCount}</h4>
    </div>
  );
}

export default TodoList;
