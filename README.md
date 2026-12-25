# Tel-U Knowledge
Aplikasi web berbagi ilmu dan catatan kuliah antar mahasiswa. Pengguna dapat membuat postingan singkat berisi judul, isi, dan kategori, mencari postingan berdasarkan judul atau kategori, dan melakukan repost.

## Teknologi
- Frontend: React, Vite
- Backend: NestJS (REST API)
- Database: PostgreSQL
- ORM: Prisma

## Struktur Proyek

```
.
├── backend/        REST API NestJS + Prisma
│   ├── prisma/     schema.prisma dan migrasi
│   └── src/
├── src/            Frontend React
├── screenshots/
└── README.md
```

## Cara Menjalankan

### Prasyarat

- Node.js
- PostgreSQL yang sudah berjalan, dengan database `webpro_db`

### Backend

```bash
cd backend
npm install
```

Salin `.env.example` menjadi `.env`, lalu isi password PostgreSQL:

```
DATABASE_URL="postgresql://postgres:PASSWORD@localhost:5432/webpro_db?schema=public"
```

Jalankan migrasi dan server:

```bash
npx prisma migrate dev
npm run start:dev
```

Server berjalan di `http://localhost:3000`.

### Frontend

Dari folder utama repo:

```bash
npm install
npm run dev
```

Buka alamat yang tampil di terminal (biasanya `http://localhost:5173`).

## Model Data

```prisma
model Post {
  id        Int      @id @default(autoincrement())
  judul     String
  isi       String
  kategori  String
  penulis   String   @default("Saya")
  reposted  Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## Endpoint API

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | /posts | Ambil semua postingan |
| GET | /posts?q=kata | Filter berdasarkan judul atau kategori |
| GET | /posts/:id | Ambil satu postingan |
| POST | /posts | Tambah postingan |
| PATCH | /posts/:id | Ubah postingan |
| PATCH | /posts/:id/repost | Ubah status repost |
| DELETE | /posts/:id | Hapus postingan |
| GET | /posts/stats | Total postingan dan jumlah per kategori |

## Screenshot

### 1. Migrasi Prisma

![Migrasi](screenshots/01-migrasi.png)

### 2. Tes Create

![Create](screenshots/02-create.png)

### 3. Read

![Read](screenshots/03-read.png)

### 4. Update

![Update](screenshots/04-update.png)

### 5. Delete

![Delete](screenshots/05-delete.png)

### 6. Endpoint lanjutan (filter dan statistik)

![Filter](screenshots/06-filter.png)
![Statistik](screenshots/07-statistik.png)

### 7. Tampilan desktop

![Desktop](screenshots/08-desktop.png)

### 8. Tampilan mobile

![Mobile](screenshots/09-mobile.png)

