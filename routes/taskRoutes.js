// routes/taskRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { createTask, getTasks, updateTask, deleteTask } = require('../controllers/taskController');

// Todas las rutas de tareas requieren estar logueado
router.post('/', auth, createTask);         // Crear tarea
router.get('/', auth, getTasks);            // Ver todas las tareas
router.put('/:id', auth, updateTask);       // Actualizar tarea
router.delete('/:id', auth, deleteTask);    // Eliminar tarea

module.exports = router;
