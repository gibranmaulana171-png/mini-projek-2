# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [Gibran Maulana]

**Kelas:** [11]

**Nama Proyek:** Web Portofolio Personal

**Link Vercel:** [Tautan Live Vercel]

---

## ðŸ—ï¸ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** React 18 via CDN (tanpa build tools), dijalankan langsung di browser menggunakan Babel Standalone
- **Routing:** Single Page Application (SPA) tanpa router — navigasi menggunakan smooth scroll antar section
- **Styling:** CSS Murni dengan custom properties (CSS Variables) dan teknik Glassmorphism
- **Manajemen State:** `useState` & `localStorage` untuk persistensi data antar sesi
- **AI Code Editor / LLM Assistant:** Kiro (Amazon)

**Alasan Pemisahan Komponen:** *Tuliskan alasan logismu mengapa kamu membagi komponen seperti Header, Footer, atau Card. Bagaimana struktur folder `src/components` milikmu?*

> Proyek ini menggunakan pendekatan component-based meskipun tanpa folder `src/components` karena semua kode berada dalam satu file `app.jsx`. Pemisahan komponen dilakukan berdasarkan tanggung jawab (separation of concerns):
>
> - **`Navbar`** — dipisah karena memiliki state sendiri (`scrolled`, `activeSection`) dan logika scroll listener yang tidak perlu diketahui komponen lain.
> - **`Hero`** — murni presentational, tidak memiliki state, sehingga dipisah agar komponen utama `App` tetap bersih.
> - **`WorkoutSection`** — komponen terbesar yang mengelola logika inti: tambah, hapus, toggle, filter. Dipisah agar logika bisnis terpusat di satu tempat.
> - **`TodoItem`** — dipisah karena dirender berulang (di-map), dan memiliki state lokal `removing` untuk animasi hapus.
> - **`ProgressSection`** — hanya menerima `todos` sebagai props dan menampilkan statistik. Dipisah agar tidak mencampur logika tampilan dengan logika input.
> - **`AboutSection`** & **`Footer`** — komponen statis, dipisah untuk keterbacaan kode.

---

## ðŸ—£ï¸ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks (misalnya saat menyambungkan LocalStorage dengan form contact).*

**Prompt 1 (Fokus pada Logika / State):**

> "Buat fitur tambah dan hapus item di React menggunakan useState. Untuk tambah gunakan spread operator `setTodos([...todos, newTodo])`, untuk hapus gunakan `.filter()` yaitu `todos.filter(todo => todo.id !== id)`. Setiap item harus punya id unik dari `Date.now()`. Data harus tersimpan otomatis ke localStorage setiap kali state berubah."

**Prompt 2 (Fokus pada UI / Routing):**

> "Buat navbar sticky modern dengan efek blur glassmorphism menggunakan CSS murni. Navbar harus transparan saat di atas halaman, lalu berubah menjadi lebih gelap saat di-scroll. Tambahkan highlight active section berdasarkan posisi scroll pengguna. Navigasi menggunakan smooth scroll ke ID section, bukan react-router. Tambahkan hamburger menu untuk tampilan mobile."

**Hasil Evaluasi Prompt:**

> Prompt pertama langsung menghasilkan kode yang benar dan bisa dijalankan. Kuncinya adalah menyebutkan pola yang diinginkan secara eksplisit (spread operator, filter) sehingga AI tidak menggunakan pendekatan lain seperti `push()` atau `splice()` yang tidak sesuai prinsip immutability React.
>
> Prompt kedua perlu sedikit penyesuaian. Awalnya AI menggunakan `IntersectionObserver` untuk deteksi active section, namun hasilnya kurang akurat di beberapa posisi scroll. Saya mengoreksi prompt dengan menambahkan "gunakan `window.scrollY` dan `offsetTop` untuk menentukan section aktif" sehingga hasilnya lebih presisi dan mudah dipahami.

---

## ðŸ› 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:**
    
    > File `app.jsx` tidak terbaca saat `index.html` dibuka langsung via `file://` di browser. Halaman tampil blank tanpa error yang jelas di layar, padahal kode sudah benar.
    
- **Langkah Investigasi:**
    
    > Saya membuka DevTools (F12) → tab Console, dan menemukan error: `Cross-Origin Request Blocked` atau `Failed to load module script`. Ini terjadi karena browser memblokir request file lokal antar file yang berbeda (CORS policy) saat protokol yang digunakan adalah `file://` bukan `http://`. Saya memverifikasi dengan mencoba membuka file HTML yang semua kodenya inline (tanpa file eksternal) dan itu berhasil, sehingga masalahnya terkonfirmasi ada di cara file di-load.
    
- **Kolaborasi dengan AI:**
    
    > Saya mendeskripsikan error ke AI: "Saat index.html dibuka langsung di browser, file app.jsx tidak terbaca dan halaman blank. Di console muncul CORS error. Bagaimana solusinya tanpa harus install Node.js atau build tools?" AI kemudian menjelaskan perbedaan protokol `file://` vs `http://` dan menyarankan beberapa solusi mulai dari Live Server, Python HTTP Server, hingga menggabungkan semua kode ke dalam satu file HTML.
    
- **Solusi Akhir:**
    
    > Solusinya adalah menjalankan file melalui local HTTP server, bukan membuka langsung dari File Explorer. Dengan menggunakan `python -m http.server 3000` di terminal, browser mengakses file via protokol `http://localhost:3000` sehingga tidak ada batasan CORS. Intinya: browser modern membedakan antara "membuka file lokal" dan "mengakses server lokal" — keduanya terlihat sama tapi diperlakukan berbeda dari sisi keamanan.

---

## ðŸŽ¯ 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> Selama satu pekan mengerjakan proyek FitTrack ini dengan metode Vibecoding, saya menyadari bahwa peran manusia sebagai **arsitek** jauh lebih penting dari yang saya bayangkan sebelumnya.
>
> AI sangat cepat dan akurat dalam menulis kode — dalam hitungan detik ia bisa menghasilkan ratusan baris CSS atau logika React yang benar secara sintaks. Tapi AI tidak tahu **apa yang saya inginkan** sampai saya menjelaskannya dengan tepat. Ketika saya hanya bilang "buat website olahraga", hasilnya generik. Ketika saya mendeskripsikan secara spesifik — warna neon blue, glassmorphism, spread operator untuk state, filter untuk hapus — hasilnya jauh lebih sesuai ekspektasi.
>
> Pelajaran terbesar saya: **kualitas output AI berbanding lurus dengan kualitas input manusia**. Semakin saya paham konsep dasarnya (immutability di React, CORS, CSS custom properties), semakin baik saya bisa mengarahkan AI dan mengevaluasi hasilnya. Vibecoding bukan berarti tidak perlu belajar — justru sebaliknya, pemahaman konsep membuat saya bisa menjadi arsitek yang lebih baik dan tidak sekadar menerima kode tanpa mengerti cara kerjanya.