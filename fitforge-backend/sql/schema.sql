CREATE DATABASE IF NOT EXISTS fitforge CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fitforge;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  fitnessLevel ENUM('principiante','intermedio','avanzado') DEFAULT 'principiante',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS exercises (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  muscleGroup VARCHAR(100) NOT NULL,
  equipment VARCHAR(100),
  difficulty ENUM('facil','intermedio','avanzado') DEFAULT 'intermedio',
  description TEXT,
  videoUrl VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS routines (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS routine_exercises (
  id INT AUTO_INCREMENT PRIMARY KEY,
  routineId INT NOT NULL,
  exerciseId INT NOT NULL,
  sets INT DEFAULT 3,
  reps INT DEFAULT 10,
  restSeconds INT DEFAULT 90,
  `order` INT NOT NULL,
  FOREIGN KEY (routineId) REFERENCES routines(id),
  FOREIGN KEY (exerciseId) REFERENCES exercises(id)
);

CREATE TABLE IF NOT EXISTS workout_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  routineId INT,
  startedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  finishedAt TIMESTAMP,
  durationMinutes INT,
  notes TEXT,
  FOREIGN KEY (userId) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS workout_sets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sessionId INT NOT NULL,
  exerciseId INT NOT NULL,
  setNumber INT NOT NULL,
  weight DECIMAL(5,2),
  reps INT,
  completedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sessionId) REFERENCES workout_sessions(id),
  FOREIGN KEY (exerciseId) REFERENCES exercises(id)
);
