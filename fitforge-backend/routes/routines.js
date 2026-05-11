const express = require('express');
const { createRoutine, getRoutines } = require('../repositories/routineRepository');

const router = express.Router();

router.get('/', async (_req, res) => {
  res.json({
    success: true,
    data: await getRoutines(),
  });
});

router.post('/', async (req, res) => {
  res.status(201).json({
    success: true,
    data: await createRoutine(req.body),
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

router.delete('/:id', async (req, res) => {
  res.json({
    success: true,
    data: { id: Number(req.params.id) },
  });
});

module.exports = router;
