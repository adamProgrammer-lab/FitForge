const express = require('express');
const { addSet, createSession, getSessions } = require('../repositories/workoutRepository');

const router = express.Router();

router.get('/', async (_req, res) => {
  res.json({
    success: true,
    data: await getSessions(),
  });
});

router.post('/', async (req, res) => {
  res.status(201).json({
    success: true,
    data: await createSession(req.body),
  });
});

router.put('/:id', async (req, res) => {
  res.json({
    success: true,
    data: {
      id: Number(req.params.id),
      ...req.body,
    },
  });
});

router.post('/:id/sets', async (req, res) => {
  res.status(201).json({
    success: true,
    data: await addSet(Number(req.params.id), req.body),
  });
});

module.exports = router;
