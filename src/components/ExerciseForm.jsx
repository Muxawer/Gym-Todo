import { useState } from "react";

const ExerciseForm = ({ addExercise }) => {
  const [name, setName] = useState("");
  const [reps, setReps] = useState("");
  const [sets, setSets] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addExercise(name, reps, sets);
    setName("");
    setReps("");
    setSets("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Exercise name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Reps"
        value={reps}
        onChange={(e) => setReps(e.target.value)}
      />

      <input
        type="number"
        placeholder="Sets"
        value={sets}
        onChange={(e) => setSets(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
};

export default ExerciseForm;
