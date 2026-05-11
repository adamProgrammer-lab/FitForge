const express = require('express');
const { getExercises } = require('../repositories/exerciseRepository');

const router = express.Router();

router.get('/', async (req, res) => {
  const data = await getExercises(req.query.muscleGroup);

  res.json({
    success: true,
    data,
  });
});

module.exports = router;
