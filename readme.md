# Movie App

Sebuah aplikasi Movie App dengan **frontend React/Next.js** dan **backend Express + Prisma + MySQL/PostgreSQL**.  
Frontend dan backend berada dalam **satu repository**.

## Struktur Folder

```
movie-app/
├─ apps/
│  ├─ backend/      # folder backend (Express + Prisma + API)
│  └─ frontend/     # folder frontend (Next.js / React)
├─ package.json     # opsional root package.json jika pakai workspace

---

## Prasyarat

- Node.js >= 18
- npm / yarn / pnpm
- Database MySQL atau PostgreSQL (sesuaikan `.env` backend)

---

## Setup Backend

1. Masuk ke folder backend:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
# atau
yarn install
```

3. Buat file `.env` di folder backend, contoh:
```env
DATABASE_URL="mysql://user:password@localhost:3306/db_name"
TMDB_API_KEY="your_tmdb_api_key"
PORT=5000
```

4. Jalankan migration Prisma (jika menggunakan Prisma):
```bash
npx prisma migrate dev
```

5. Jalankan server:
```bash
npm run dev
# default http://localhost:5000
```

---

## Setup Frontend

1. Masuk ke folder frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
# atau
yarn install
```

3. Buat file `.env` di folder frontend, contoh:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Jalankan frontend:
```bash
npm run dev
# default http://localhost:3000
```

---

## Folder Penting

- **backend/**: semua route, controller, service, dan Prisma schema
- **frontend/**: semua komponen React, halaman Next.js, hooks, dan styling Tailwind
- **frontend/components/forms**: LoginForm dan RegisterForm untuk modal

---

## Fitur

- Login dan Register dengan modal pop-up
- CRUD Favorite movies
- Ambil detail movie dari TMDB API
- Frontend dengan React + TailwindCSS
- Backend dengan Express + Prisma

---

## Git

- Push backend dan frontend dalam satu repo:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

- Ignore `node_modules` dan `.env` di root dan setiap folder:
```
node_modules/
*.env
frontend/.next/
backend/dist/
```

---

## Catatan

- Pastikan backend sudah running sebelum menggunakan frontend.
- Sesuaikan `.env` dengan database dan API key yang kamu punya.

