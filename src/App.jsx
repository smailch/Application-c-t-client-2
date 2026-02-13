import { useState } from "react";
import Counter from "./components/Counter";
import ListManager from "./components/ListManager"; 
import ColorBox from "./components/ColorBox";
import NotesManager from "./components/NotesManager"; // Added missing import
import TodoList from "./components/TodoList"; // Added missing import for TodoList

function App() {
  const [step, setStep] = useState(1);

  return (
    <div>
      <h1>Application React</h1>

      <section>
        <h2>Compteur</h2>
        <p>Choisir le step :</p>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
        <Counter initialCount={10} step={step} />
      </section>

      <section>
        <h2>Gestion de Liste</h2>
        <ListManager />
      </section>

      <section>
        <h2>Boîte de Couleur</h2>
        <ColorBox
          initialColor="#ff0000"
          colorOptions={["#ff0000", "#00ff00", "#0000ff", "#ffff00"]}
        />
      </section>
      <section>
        <h2>Gestion des Notes</h2>
        <NotesManager initialNotes={[12, 15, 18]} />
      </section>
      <section>
        <h2>Liste de Tâches</h2>
        <TodoList
        initialTasks={[
          { name: "Faire TP", priority: "Haute", completed: false },
          { name: "Lire cours", priority: "Moyenne", completed: false }
        ]}
        />
      </section>
    </div>
  );
}

export default App;
