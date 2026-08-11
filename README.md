# Absenku — Aplikasi Absensi Siswa (MVP)

Project scaffold for the PRD in the workspace.

Quick start

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Open http://localhost:3000

Notes

- Admin PIN (MVP): `1234` (set in `/src/pages/admin/login.tsx`). Replace with proper auth for production.
- Data stored in browser LocalStorage under keys `absenku_students_v1` and `absenku_attendance_v1`.
- To reset data, open DevTools → Application → Local Storage, remove keys or call `resetAllData()` from console.
