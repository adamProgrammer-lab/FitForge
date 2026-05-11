const sampleRoutines = [
  { id: 1, name: 'Push Pull Legs', description: 'Fuerza e hipertrofia', exercisesCount: 5 },
  { id: 2, name: 'Full Body', description: 'Rutina eficiente para 3 días', exercisesCount: 6 },
];

async function getRoutines() {
  return sampleRoutines;
}

async function createRoutine(payload) {
  return {
    id: Date.now(),
    ...payload,
  };
}

module.exports = {
  getRoutines,
  createRoutine,
};
