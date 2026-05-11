const express = require('express');
const jwt = require('jsonwebtoken');
const { createUser, findUserByEmail } = require('../repositories/userRepository');

const router = express.Router();

router.post('/register', async (req, res) => {
  const user = await createUser(req.body);

  res.status(201).json({
    success: true,
    data: user,
  });
});

router.post('/login', async (req, res) => {
  const user = await findUserByEmail(req.body.email);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Credenciales incorrectas.',
    });
  }

  const token = jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET || 'fitforge-dev-secret',
    { expiresIn: '1d' },
  );

  return res.json({
    success: true,
    data: {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        fitnessLevel: user.fitnessLevel,
      },
    },
  });
});

router.get('/me', (_req, res) => {
  res.json({
    success: true,
    data: {
      id: 1,
      email: 'demo@fitforge.app',
      name: 'Adam Cazorla',
      fitnessLevel: 'avanzado',
    },
  });
});

module.exports = router;
