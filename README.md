# Jelajah — Katalog Destinasi Wisata Indonesia

Aplikasi web fullstack katalog destinasi wisata Indonesia yang dikembangkan secara bertahap dari frontend React + Vite hingga backend REST API NestJS + PostgreSQL + Prisma ORM (Tugas Perkuliahan PPW Bab 10).

## Teknologi yang Digunakan

- **Frontend:** React 19, Vite, CSS
- **Backend:** NestJS 12, TypeScript, `class-validator`
- **Database & ORM:** PostgreSQL, Prisma ORM (`@prisma/client`)

## Struktur Proyek

```text
Individu-PPW/
├── backend/                  # REST API NestJS + Prisma ORM
│   ├── prisma/
│   │   ├── schema.prisma     # Model Destination -> tabel destinations
│   │   └── seed.mjs          # Data awal destinasi wisata
│   ├── src/
│   │   ├── destinations/     # Controller, Service, DTO CRUD & query lanjutan
│   │   └── prisma/           # PrismaService & PrismaModule
│   ├── .env.example
│   └── destinations.http     # Contoh request HTTP untuk testing API
├── docs/
│   └── screenshots/          # Dokumentasi screenshot tahapan & tampilan
└── src/                      # Frontend React
```

## Cara Menjalankan

### 1. Siapkan Database & Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env dan sesuaikan DATABASE_URL / DIRECT_URL dengan kredensial PostgreSQL lokal Anda
npx prisma migrate dev --name init
node prisma/seed.mjs
npm run start:dev
```
Backend berjalan di `http://localhost:3001`.

### 2. Jalankan Frontend
```bash
# Dari root folder proyek
npm install
npm run dev
```

## Daftar Endpoint REST API

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| `GET` | `/destinations` | Mengambil semua destinasi (mendukung query `?tag=` & `?search=`) |
| `GET` | `/destinations/stats` | Statistik jumlah destinasi total & per kategori (`count` + `groupBy`) |
| `GET` | `/destinations/:id` | Mengambil detail destinasi berdasarkan `id` |
| `POST` | `/destinations` | Menambahkan destinasi baru |
| `PATCH` | `/destinations/:id` | Memperbarui data destinasi |
| `DELETE` | `/destinations/:id` | Menghapus destinasi |
| `POST` | `/ai/draft-destination` | Membuat draf form destinasi dari teks bebas (dilindungi `ApiAccessGuard`) |
| `POST` | `/ai/itinerary` | Membuat itinerary harian (`jj.mm`) berbasis AI untuk destinasi terpilih |
| `POST` | `/ai/tips` | Membuat tips perjalanan terkategori berbasis AI untuk destinasi terpilih |
