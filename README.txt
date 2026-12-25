JFFUNSTORE - proyek website + backend cek username Roblox

CARA JALANKAN LOKAL:
1. Install Node.js versi 18 atau lebih baru.
2. Buka terminal pada folder proyek ini.
3. Jalankan: npm install
4. Jalankan: npm start
5. Buka: http://localhost:3000

DEPLOY:
Deploy folder proyek ini ke Railway sebagai aplikasi Node.js.
Railway akan membaca package.json dan menjalankan `npm start`.
Jangan deploy hanya folder public ke GitHub Pages, karena endpoint backend
/api/roblox/username harus berjalan di server.

CATATAN:
- Endpoint memeriksa apakah username ditemukan melalui Roblox Users API.
- Pemeriksaan username bukan bukti bahwa pembeli memiliki akun tersebut.
- Pesanan, status admin, login admin, dan chat pada prototype HTML masih
  berbasis browser/localStorage. Belum menjadi sistem produksi.
- Jangan gunakan password admin demo pada website publik.
