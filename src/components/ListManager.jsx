import { useState } from "react";

function ListManager() {
  const [items, setItems] = useState([
    { name: "React", priority: "Haute", completed: false },
    { name: "Angular", priority: "Moyenne", completed: false },
    { name: "VueJs", priority: "Basse", completed: false },
  ]);
  const [newItem, setNewItem] = useState("");
  const [newPriority, setNewPriority] = useState("Moyenne");
  const [searchTerm, setSearchTerm] = useState("");

  const handleAdd = () => {
    if (newItem.trim() !== "") {
      setItems([...items, { name: newItem, priority: newPriority, completed: false }]);
      setNewItem("");
      setNewPriority("Moyenne");
    }
  };

  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    setItems(
      items.map((item, i) =>
        i === index ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalTasks = items.length;
  const completedTasks = items.filter((item) => item.completed).length;

  return (
    <div>
      <h2>Liste dynamique</h2>

      <input
        type="text"
        placeholder="Rechercher une tâche"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>
            <span
              style={{ textDecoration: item.completed ? "line-through" : "none" }}
            >
              {item.name} ({item.priority})
            </span>
            <button onClick={() => toggleComplete(index)}>
              {item.completed ? "Annuler" : "Terminer"}
            </button>
            <button onClick={() => handleDelete(index)}>Supprimer</button>
          </li>
        ))}
      </ul>

      <p>Total des tâches : {totalTasks}</p>
      <p>Tâches terminées : {completedTasks}</p>

      <input
        type="text"
        placeholder="Nom de la tâche"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <select
        value={newPriority}
        onChange={(e) => setNewPriority(e.target.value)}
      >
        <option value="Haute">Haute</option>
        <option value="Moyenne">Moyenne</option>
        <option value="Basse">Basse</option>
      </select>
      <button onClick={handleAdd}>Ajouter</button>
    </div>
  );
}

export default ListManager;