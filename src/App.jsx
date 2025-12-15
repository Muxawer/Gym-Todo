import { useState } from "react";
import ExerciseForm from "./components/ExerciseForm.jsx";
import ExerciseFilters from "./components/ExerciseFilters.jsx";
import ExerciseItem from "./components/ExerciseItem.jsx";


const App = () => {
const [exercises, setExercises] = useState([]);
const [filter, setFilter] = useState("all");


const addExercise = (name, reps, sets) => {
if (!name.trim()) return;
setExercises([
...exercises,
{ id: Date.now(), name, reps, sets, completed: false },
]);
};


const toggleComplete = (id) => {
setExercises(
exercises.map((ex) =>
ex.id === id ? { ...ex, completed: !ex.completed } : ex
)
);
};


const deleteExercise = (id) => {
setExercises(exercises.filter((ex) => ex.id !== id));
};


const filteredExercises = exercises.filter((ex) => {
if (filter === "completed") return ex.completed;
if (filter === "active") return !ex.completed;
return true;
});


return (
<div className="app">
<h1>Gym Routine Tracker</h1>
<ExerciseForm addExercise={addExercise} />
<ExerciseFilters setFilter={setFilter} />


<ul className="exercise-list">
{filteredExercises.map((ex) => (
<ExerciseItem
key={ex.id}
exercise={ex}
toggleComplete={toggleComplete}
deleteExercise={deleteExercise}
/>
))}
</ul>
</div>
);
};


export default App
