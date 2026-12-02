# MSU Character Raffle Tracker

Frontend: React + Vite. Backend: Express (`api-app.ts`) yang berjalan sebagai Netlify Function (`netlify/functions/api.ts`).

## Deploy ke Netlify (gratis, tanpa billing)

1. Upload folder ini ke repo GitHub (atau pakai Netlify CLI).
2. Netlify > Add new site > Import from Git. Build command `npm run build`, publish directory `dist` (sudah diatur di `netlify.toml`).
3. Site configuration > Environment variables: tambahkan `MSU_API_KEY` berisi API key MSU Anda.
4. Deploy.

## Jalankan lokal

1. `npm install`
2. Buat `.env` berisi `MSU_API_KEY=...`
3. `npm run dev` (http://localhost:3000)
