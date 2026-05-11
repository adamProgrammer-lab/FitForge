const express = require('express');

const router = express.Router();

router.get('/progress', (_req, res) => {
  res.json({
    success: true,
    data: {
      weeklyVolume: [
        { label: 'W1', value: 3200 },
        { label: 'W2', value: 4100 },
        { label: 'W3', value: 4600 },
        { label: 'W4', value: 5200 },
      ],
      bestWeights: [
        { label: 'Ene', value: 80 },
        { label: 'Feb', value: 85 },
        { label: 'Mar', value: 90 },
        { label: 'Abr', value: 95 },
        { label: 'May', value: 100 },
      ],
      monthlySummary: {
        workouts: 12,
        hours: 48,
        totalVolumeKg: 8400,
      },
    },
  });
});

router.get('/overview', (_req, res) => {
  res.json({
    success: true,
    data: {
      activeDays: 4,
      weeklyVolumeKg: 5200,
      frequentExercises: ['Press de banca', 'Sentadilla', 'Dominadas'],
    },
  });
});

module.exports = router;
