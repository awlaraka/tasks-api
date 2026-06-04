# Tasks API — Praktikum Pertemuan 5

REST API sederhana untuk manajemen task menggunakan **Node.js, Express.js, Sequelize ORM, dan PostgreSQL**.

---

## Tech Stack

| Teknologi | Versi |
|-----------|-------|
| Node.js | ≥ 18 |
| Express.js | ^4.18 |
| Sequelize ORM | ^6.35 |
| Sequelize CLI | ^6.6 |
| PostgreSQL | ≥ 14 |
| pg / pg-hstore | ^8.11 |
| Nodemon | ^3.0 |

---

## Cara Menjalankan

### 1. Clone & Install

```bash
git clone https://github.com/<username>/tasks-api.git
cd tasks-api
npm install
```

### 2. Setup Database

Buat database PostgreSQL:

```sql
CREATE DATABASE tasks_db;
```

### 3. Konfigurasi Environment

```bash
cp .env.example .env
# Edit .env sesuai konfigurasi PostgreSQL kamu
```

### 4. Jalankan Migrasi

```bash
npx sequelize-cli db:migrate
```

### 5. Jalankan Server

```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Server berjalan di: `http://localhost:3000`

---

## Endpoints API

### Base URL: `/api/tasks`

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/tasks` | Ambil semua tasks |
| GET | `/api/tasks/:id` | Ambil task by ID |
| POST | `/api/tasks` | Buat task baru |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Hapus task |

---

## Format Response (Konsisten)

Semua response menggunakan struktur yang sama:

```json
{
  "status": "success" | "error",
  "message": "Pesan deskriptif",
  "data": { ... } | null
}
```

### Contoh Sukses

```json
{
  "status": "success",
  "message": "Task berhasil dibuat",
  "data": {
    "id": 1,
    "title": "Belajar Express.js",
    "no_hp": "08123456789",
    "completed": false,
    "createdAt": "2026-06-04T10:00:00.000Z",
    "updatedAt": "2026-06-04T10:00:00.000Z"
  }
}
```

### Contoh Error

```json
{
  "status": "error",
  "message": "Validasi gagal: title wajib diisi dan tidak boleh kosong",
  "data": null
}
```

---

## Contoh Request

### POST /api/tasks

```json
{
  "title": "Belajar Sequelize",
  "no_hp": "08123456789"
}
```

### GET /api/tasks — Response

```json
{
  "status": "success",
  "message": "Berhasil mengambil data tasks",
  "data": [
    {
      "id": 1,
      "title": "Belajar Sequelize",
      "no_hp": "08123456789",
      "completed": false,
      "createdAt": "2026-06-04T10:00:00.000Z",
      "updatedAt": "2026-06-04T10:00:00.000Z"
    }
  ]
}
```

### DELETE /api/tasks/:id — Response (200 OK)

```json
{
  "status": "success",
  "message": "Task berhasil dihapus",
  "data": {
    "id": 1,
    "message": "deleted"
  }
}
```

---

## Penjelasan Soal

### Soal 1 — Format Error Response Konsisten

Format konsisten artinya **setiap response API selalu menggunakan struktur JSON yang sama**, baik sukses maupun gagal. Struktur yang digunakan:

```json
{ "status": "...", "message": "...", "data": ... }
```

**Mengapa penting bagi frontend?**
- Frontend cukup cek `status === 'success'` atau `'error'` tanpa perlu mengecek HTTP status code secara berbeda-beda
- Pesan error selalu ada di field `message` yang konsisten
- Mudah dibuat interceptor/handler global di Axios atau Fetch API

### Soal 2 — DELETE 200 vs 204

Dipilih **200 OK** dengan alasan:
- Response body berisi konfirmasi `{ "message": "deleted", "id": ... }` sehingga frontend tahu persis task mana yang dihapus
- Memudahkan debugging dan logging
- **204 No Content** tidak boleh mengirim body, sehingga frontend tidak mendapat konfirmasi apapun

### Soal 3 — Tambah `no_hp` di POST Body

Field `no_hp` ditambahkan di model Task dan diterima dari body request:

```json
{ "title": "Task baru", "no_hp": "08xxx" }
```

### Soal 4 — Tampilkan `no_hp` di GET /api/tasks

Field `no_hp` dimasukkan ke dalam `attributes` di query `findAll` dan `findByPk` sehingga tampil di setiap response GET.

---

## Struktur Folder

```
tasks-api/
├── app.js                  # Entry point
├── config/
│   └── config.js           # Konfigurasi database
├── controllers/
│   └── taskController.js   # Logic tiap endpoint
├── migrations/
│   └── ...-create-tasks.js # Migrasi tabel tasks
├── models/
│   ├── index.js
│   └── task.js             # Model Task (title, no_hp, completed)
├── routes/
│   └── taskRoutes.js       # Definisi route
├── .env.example
├── .gitignore
└── package.json
```
