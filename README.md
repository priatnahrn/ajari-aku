# 🎓 Ajari Aku - Platform Belajar CPNS Modern

![Ajari Aku Banner](https://via.placeholder.com/1200x400?text=Ajari+Aku+Platform+-+Coming+Soon)

**Ajari Aku** adalah platform pembelajaran interaktif yang dirancang khusus untuk membantu calon pegawai negeri sipil (CPNS) mempersiapkan diri menghadapi ujian seleksi (SKD). Dengan pendekatan gamifikasi dan desain antarmuka yang modern, kami membuat proses belajar menjadi lebih menyenangkan, terukur, dan efektif.

🔗 **[Live Demo](https://ajari-aku.vercel.app)** *(Link placeholder - ganti dengan link deploy asli)*

---

## ✨ Fitur Unggulan

### 🎮 Gamifikasi & Progres Belajar
- **Sistem XP & Level:** Dapatkan XP setiap kali menyelesaikan materi atau kuis.
- **Badge & Achievements:** Koleksi lencana unik untuk setiap pencapaian (misal: "Rajin Belajar", "Master TIU").
- **Streak Harian:** Jaga semangat belajar dengan fitur streak harian.
- **Leaderboard:** Bandingkan progresmu dengan pengguna lain.

### 📚 Materi Pembelajaran Lengkap
- **TWK (Tes Wawasan Kebangsaan):** Materi sejarah, UUD 1945, dan pilar negara.
- **TIU (Tes Intelegensi Umum):** Logika, numerik, dan verbal.
- **TKP (Tes Karakteristik Pribadi):** Simulasi kepribadian dan integritas.
- **Multi-format:** Materi tersedia dalam bentuk Teks, Video, dan PDF.

### 📝 Simulasi Ujian & Kuis
- **Try Out SKD:** Simulasi ujian nyata dengan batas waktu dan sistem penilaian standar CAT (Computer Assisted Test).
- **Latihan Soal Harian:** Kuis singkat untuk melatih pemahaman per bab.
- **Analisis Hasil:** Lihat skor detail, jawaban benar/salah, dan pembahasan.

### 🔐 Manajemen Akun & Keamanan
- **Autentikasi Aman:** Login dan Register menggunakan JWT (JSON Web Token).
- **Manajemen Profil:** Ubah foto profil, bio, dan target ujian.
- **Langganan Premium:** Akses materi eksklusif untuk pengguna berbayar.

---

## 🛠️ Teknologi yang Digunakan

Proyek ini dibangun menggunakan teknologi web modern untuk menjamin performa dan skalabilitas:

### Frontend
- **Framework:** [React](https://reactjs.org/) (via [Vite](https://vitejs.dev/))
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **State Management:** React Hooks
- **Routing:** React Router DOM
- **Icons:** Lucide React & React Icons
- **HTTP Client:** Axios

### Backend
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** [Express.js](https://expressjs.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Auth:** JWT & Bcrypt

---

## 🚀 Cara Menjalankan Project (Local Development)

Ikuti langkah-langkah berikut untuk menjalankan proyek ini di komputer lokal Anda.

### Prasyarat
- Node.js (v18+)
- PostgreSQL (Pastikan service database berjalan)

### 1. Clone Repository
```bash
git clone https://github.com/username/ajari-aku.git
cd ajari-aku
```

### 2. Setup Backend
Masuk ke folder backend, install dependencies, dan setup database.

```bash
cd ajari-backend
npm install
```

Buat file `.env` di dalam folder `ajari-backend` dan isi konfigurasi berikut:
```env
PORT=5000
DATABASE_URL="postgresql://user:password@localhost:5432/ajari_db?schema=public"
JWT_SECRET="rahasia_negara_api"
```

Jalankan migrasi database:
```bash
npx prisma migrate dev --name init
npm run seed  # (Opsional) Isi data awal
```

Jalankan server backend:
```bash
npm run dev
```

### 3. Setup Frontend
Buka terminal baru, masuk ke folder frontend, dan jalankan aplikasi.

```bash
cd ajari-frontend
npm install
npm run dev
```

Buka browser dan akses: `http://localhost:5173`

---

## 📸 Tangkapan Layar (Screenshots)

| Dashboard User | Latihan Soal |
| :---: | :---: |
| ![Dashboard](https://via.placeholder.com/500x300?text=Dashboard+UI) | ![Quiz](https://via.placeholder.com/500x300?text=Quiz+UI) |

| Materi Belajar | Halaman Profil |
| :---: | :---: |
| ![Materi](https://via.placeholder.com/500x300?text=Materi+Page) | ![Profile](https://via.placeholder.com/500x300?text=Profile+Page) |

---

## 🤝 Kontribusi

Kontribusi selalu diterima! Silakan buat *Issue* untuk melaporkan bug atau *Pull Request* untuk fitur baru.

1. Fork repository ini
2. Buat branch fitur (`git checkout -b fitur-keren`)
3. Commit perubahan (`git commit -m 'Menambahkan fitur keren'`)
4. Push ke branch (`git push origin fitur-keren`)
5. Buat Pull Request

---

## 📄 Lisensi

Project ini dilisensikan di bawah [MIT License](LICENSE).

---

Dibuat dengan ❤️ oleh [Nama Anda]
