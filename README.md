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

## Dokumentasi Screenshot

### 1. Database PostgreSQL, Model & Migrasi Prisma
- **PostgreSQL & Tabel `destinations`**  
  ![PostgreSQL Database](docs/screenshots/ss%20postgre.png)
- **Schema Prisma (`schema.prisma`)**  
  ![Schema Prisma](docs/screenshots/schema.png)
- **Migrasi Awal (`npx prisma migrate dev`)**  
  ![Prisma Migrate](docs/screenshots/migrate.png)
- **Prisma Studio / Data Awal**  
  ![Prisma Studio](docs/screenshots/prissma.png)

### 2. Service Backend (`PrismaService` & `DestinationsService`)
- **`PrismaService`**  
  ![PrismaService](docs/screenshots/prismaservice.png)
- **`DestinationsService`**  
  ![DestinationsService](docs/screenshots/destinationservice.png)

### 3. Pengujian CRUD & Persistensi (Postman)
- **Create (`POST /destinations`)**  
  ![Create](docs/screenshots/Create.png)
- **Read (`GET /destinations`)**  
  ![Read](docs/screenshots/Read.png)
- **Update (`PATCH /destinations/:id`)**  
  ![Update](docs/screenshots/Update.png)
- **Delete (`DELETE /destinations/:id`)**  
  ![Delete](docs/screenshots/Delete.png)
- **Persistensi Setelah Server Restart**  
  ![Restart Persistence](docs/screenshots/Restart.png)

### 4. Tampilan Frontend (Desktop & Mobile)
- **Tampilan Desktop**  
  ![Tampilan Desktop](docs/screenshots/Tampilan%20Desktop.png)
- **Tampilan Mobile**  
  ![Tampilan Mobile](docs/screenshots/Tampilan%20Mobile.png)
