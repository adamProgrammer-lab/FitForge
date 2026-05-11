const sampleSessions = [
  {
    id: 1,
    routineId: 1,
    startedAt: new Date().toISOString(),
    durationMinutes: 47,
    notes: 'Buena energía y progresión estable.',
  },
];

async function getSessions() {
  return sampleSessions;
}

async function createSession(payload) {
  return {
    id: Date.now(),
    ...payload,
  };
}

async function addSet(sessionId, payload) {
  return {
    id: Date.now(),
    sessionId,
    ...payload,
  };
}

module.exports = {
  addSet,
  createSession,
  getSessions,
};
