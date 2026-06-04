const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// GET    /api/tasks       → Ambil semua tasks (tampil no_hp - Soal 4)
// POST   /api/tasks       → Buat task baru (dengan no_hp - Soal 3)
// GET    /api/tasks/:id   → Ambil task by ID
// PUT    /api/tasks/:id   → Update task
// DELETE /api/tasks/:id   → Hapus task (200 OK - Soal 2)

router.get('/', getAllTasks);
router.post('/', createTask);
router.get('/:id', getTaskById);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
