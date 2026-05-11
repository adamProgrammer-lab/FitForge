async function createUser(payload) {
  return {
    id: 1,
    ...payload,
  };
}

async function findUserByEmail(email) {
  return email === 'demo@fitforge.app'
    ? {
        id: 1,
        email,
        password: '$2a$10$demo',
        name: 'Adam Cazorla',
        fitnessLevel: 'avanzado',
      }
    : null;
}

module.exports = {
  createUser,
  findUserByEmail,
};
