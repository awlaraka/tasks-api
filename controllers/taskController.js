const { Task } = require('../models');

// ============================================================
// FORMAT RESPONSE KONSISTEN (Soal 1)
// Semua response menggunakan struktur:
// { status: 'success'|'error', message: '...', data: {} | null }
// Ini memudahkan frontend untuk selalu tahu cara handle response.
// ============================================================

/**
 * Helper: format sukses
 */
const successResponse = (res, statusCode, message, data = null) => {
  return res.status(statusCode).json({
    status: 'success',
    message,
    data
  });
};

/**
 * Helper: format error
 * Soal 1: Format error response yang konsisten agar frontend
 * tidak perlu menebak struktur data saat terjadi kegagalan.
 */
const errorResponse = (res, statusCode, message, data = null) => {
  return res.status(statusCode).json({
    status: 'error',
    message,
    data
  });
};

// GET /api/tasks
// Soal 4: Tampilkan no_hp di data tasks
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.findAll({
      attributes: ['id', 'title', 'no_hp', 'completed', 'createdAt', 'updatedAt'],
      order: [['createdAt', 'DESC']]
    });

    return successResponse(res, 200, 'Berhasil mengambil data tasks', tasks);
  } catch (error) {
    return errorResponse(res, 500, 'Gagal mengambil data tasks', error.message);
  }
};

// GET /api/tasks/:id
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByPk(id, {
      attributes: ['id', 'title', 'no_hp', 'completed', 'createdAt', 'updatedAt']
    });

    if (!task) {
      return errorResponse(res, 404, `Task dengan id ${id} tidak ditemukan`);
    }

    return successResponse(res, 200, 'Berhasil mengambil task', task);
  } catch (error) {
    return errorResponse(res, 500, 'Gagal mengambil task', error.message);
  }
};

// POST /api/tasks
// Soal 3: Tambah parameter no_hp di body request
const createTask = async (req, res) => {
  try {
    // Soal 3: Destructure no_hp dari body
    const { title, no_hp } = req.body;

    // Validasi: title wajib ada dan tidak boleh kosong
    if (!title || title.trim() === '') {
      return errorResponse(res, 400, 'Validasi gagal: title wajib diisi dan tidak boleh kosong');
    }

    const newTask = await Task.create({
      title: title.trim(),
      no_hp: no_hp || null,  // Soal 3: simpan no_hp, boleh null
      completed: false
    });

    return successResponse(res, 201, 'Task berhasil dibuat', newTask);
  } catch (error) {
    // Handle Sequelize validation errors
    if (error.name === 'SequelizeValidationError') {
      const messages = error.errors.map(e => e.message);
      return errorResponse(res, 400, 'Validasi gagal: ' + messages.join(', '));
    }
    return errorResponse(res, 500, 'Gagal membuat task', error.message);
  }
};

// PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, no_hp, completed } = req.body;

    const task = await Task.findByPk(id);
    if (!task) {
      return errorResponse(res, 404, `Task dengan id ${id} tidak ditemukan`);
    }

    // Hanya update field yang dikirim
    if (title !== undefined) {
      if (title.trim() === '') {
        return errorResponse(res, 400, 'Validasi gagal: title tidak boleh kosong');
      }
      task.title = title.trim();
    }
    if (no_hp !== undefined) task.no_hp = no_hp;
    if (completed !== undefined) task.completed = completed;

    await task.save();

    return successResponse(res, 200, 'Task berhasil diperbarui', task);
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      const messages = error.errors.map(e => e.message);
      return errorResponse(res, 400, 'Validasi gagal: ' + messages.join(', '));
    }
    return errorResponse(res, 500, 'Gagal memperbarui task', error.message);
  }
};

// DELETE /api/tasks/:id
// Soal 2: Menggunakan 200 OK dengan body message (bukan 204 No Content)
// Alasan: Tim QA dan frontend bisa membaca konfirmasi penghapusan,
// serta id task yang dihapus untuk keperluan UI update.
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByPk(id);

    if (!task) {
      return errorResponse(res, 404, `Task dengan id ${id} tidak ditemukan`);
    }

    const deletedTaskId = task.id;
    await task.destroy();

    // Soal 2: 200 OK dengan body message (sesuai standar yang diminta tim QA)
    return successResponse(res, 200, 'Task berhasil dihapus', {
      id: deletedTaskId,
      message: 'deleted'
    });
  } catch (error) {
    return errorResponse(res, 500, 'Gagal menghapus task', error.message);
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
