const sampleExercises = [
  { id: 1, name: 'Press de banca', muscleGroup: 'pecho', equipment: 'barra', difficulty: 'avanzado' },
  { id: 2, name: 'Dominadas pronas', muscleGroup: 'espalda', equipment: 'peso corporal', difficulty: 'intermedio' },
  { id: 3, name: 'Sentadilla trasera', muscleGroup: 'piernas', equipment: 'barra', difficulty: 'avanzado' },
];

async function getExercises(muscleGroup) {
  if (!muscleGroup) {
    return sampleExercises;
  }

  return sampleExercises.filter((exercise) => exercise.muscleGroup === muscleGroup.toLowerCase());
}

module.exports = {
  getExercises,
};
