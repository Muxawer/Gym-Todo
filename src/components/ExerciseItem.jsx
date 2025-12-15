// ./components/ExerciseItem.jsx
const ExerciseItem = ({ exercise, toggleComplete, deleteExercise }) => {
  return (
    <li className={`exercise-item ${exercise.completed ? "done" : ""}`}>
      <span onClick={() => toggleComplete(exercise.id)}>
        {exercise.name} - {exercise.reps} reps x {exercise.sets} sets
      </span>
      <button onClick={() => deleteExercise(exercise.id)}>Delete</button>
    </li>
  );
};

export default ExerciseItem;
