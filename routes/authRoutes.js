// routes/authRoutes.js
const express = require('express');
const router = express.Router();

// IMPORT: controlador (asegurate que exista en controllers/authController.js)
const { register, login } = require('../controllers/authController');

// Ruta de prueba rápida
router.get('/', (req, res) => {
  res.send('Ruta /api/auth funcionando');
});

// Endpoints
router.post('/register', register);
router.post('/login', login);

module.exports = router;
