# Situs Dwibahasa: Indonesia (default) + Inggris

Tanggal: 2026-12-09

## Maksud

Pemilik ingin calon klien Indonesia menemukan ceikdo.com lewat Google dalam bahasa Indonesia, sambil tetap menyediakan versi Inggris. Bahasa Indonesia jadi default; tombol ganti bahasa ada di navbar. Saat ini seluruh situs berbahasa Inggris.

Ini juga fondasi untuk dashboard (proyek berikutnya): struktur data dwibahasa yang ditetapkan di sini akan dipakai dashboard untuk menyimpan konten.

## Tujuan

- Semua teks yang dilihat pengunjung tersedia dalam `id` dan `en`: teks antarmuka, data konten (profil, proyek, layanan, pengalaman, pendidikan, artikel, CTA), konten halaman Contact, dan metadata SEO.
- Bahasa Indonesia di URL tanpa awalan; Inggris di bawah `/en`.
- Tombol ganti bahasa di navbar (desktop dan mobile) membawa pengunjung ke halaman yang sama di bahasa lain.
- Google bisa mengindeks kedua bahasa secara terpisah.

## Non-goal

- Bahasa ketiga.
- Slug artikel yang diterjemahkan (slug sama di kedua bahasa).
- Pengalihan otomatis berdasarkan bahasa browser atau IP.
- Menerjemahkan nama merek, nama teknologi, nama universitas, dan nama proyek klien.
- Library i18n (i18next dan sejenisnya) atau dependency npm baru.

## Anti-goal

- Ada teks Inggris yang tertinggal di versi Indonesia, atau sebaliknya.
- Pengalihan otomatis yang membuat Googlebot hanya melihat satu bahasa.
- Tag SEO salah, sehingga dua versi dianggap konten duplikat.
- Terjemahan kaku atau terasa mesin. Kontennya bersuara pemilik.

## Pendekatan

1. **URL per bahasa: `/…` untuk Indonesia, `/en/…` untuk Inggris** — dipilih pemilik. Kedua bahasa terindeks, link yang dibagikan membawa bahasanya.
2. Tombol saja dengan pilihan disimpan di browser — ditolak: Google hanya melihat satu bahasa, bertentangan dengan tujuan.
3. Subdomain `en.ceikdo.com` — ditolak: butuh deploy dan DNS terpisah di cPanel.

Konsekuensi yang disetujui: URL lama (misalnya `/about`) yang terindeks berbahasa Inggris akan berisi bahasa Indonesia; versi Inggris pindah ke `/en/about`. Google menyesuaikan dalam beberapa minggu lewat `hreflang` dan sitemap baru.

## Keputusan

### Bahasa aktif dan routing

- Bahasa ditentukan **hanya dari URL**: path diawali `/en` (persis `/en` atau `/en/…`) berarti `en`; selain itu `id`.
- `src/App.jsx`: route halaman dibuat sekali dan dipasang dua kali, di bawah `/` dan di bawah `/en`. Path `*` di masing-masing menampilkan NotFound dalam bahasanya.
- `/en/` dengan garis miring di akhir diperlakukan sama dengan `/en`.
- Semua link internal (`Link`, `NavLink`, `Button to`) melewati helper yang menambahkan awalan `/en` saat bahasa aktif `en`. Tidak ada link internal yang ditulis mentah.

### Modul i18n (`src/i18n/`)

- `useLang()` mengembalikan `"id" | "en"` dari `useLocation()`.
- `localePath(path, lang)`: `("/about","en") → "/en/about"`, `("/","en") → "/en"`, `("/about","id") → "/about"`.
- `switchPath(pathname)`: path yang sama dalam bahasa lain. `"/about" → "/en/about"`, `"/en/about" → "/about"`, `"/en" → "/"`, `"/" → "/en"`.
- `pick(value, lang)`: bila `value` berbentuk objek `{ id, en }`, kembalikan `value[lang]`; selain itu kembalikan `value` apa adanya (untuk nama merek dan nama teknologi).
- `messages.js` berisi kamus teks antarmuka, berupa `{ id: {...}, en: {...} }` dengan kunci identik di kedua bahasa. Hook `useT()` mengembalikan `t(key)`. Kunci yang hilang adalah bug: tes memastikan kedua kamus memiliki kunci yang sama persis.

### Data dwibahasa

- Setiap field teks yang diterjemahkan di `src/data/*.js` diubah menjadi `{ id: "…", en: "…" }`. Field yang tidak diterjemahkan (slug, URL, gambar, nama teknologi, periode, nama institusi, nama proyek) tetap string biasa.
- Artikel: `title`, `excerpt`, `category`, `readTime`, dan setiap `content[].heading` serta `content[].body` menjadi dwibahasa.
- `date` artikel disimpan sebagai ISO `YYYY-MM-DD` dan ditampilkan lewat `Intl.DateTimeFormat` sesuai bahasa (`10 Okt 2026` / `Oct 10, 2026`). Ini memperbaiki juga `new Date(article.date)` di JSON-LD.
- Instansi, periode, dan gelar ikut dwibahasa (keputusan builder; dicek pemilik di titik cek 2): `experience[].place` memakai nama resmi Indonesia di `id` ("Dinas Perumahan Rakyat dan Kawasan Permukiman Kabupaten Nagan Raya"); "Present" menjadi "Sekarang"; nama gelar memakai sebutan Indonesia (misalnya "Magister Kecerdasan Buatan").
- Harga layanan: `{ id: "Mulai dari Rp2.500.000", en: "Starting at IDR 2,500,000" }`.
- Langkah dan FAQ di Contact dipindahkan dari `Contact.jsx` ke `src/data/contact.js`, dalam format dwibahasa.
- Teks Contact lain, judul section Home, PageHeader, dan label statistik (`getStats`) masuk ke `messages.js`. `getStats` mengembalikan kunci label, bukan teks.
- Tes memastikan setiap objek dwibahasa di data memiliki `id` dan `en` yang tidak kosong.

### Tombol ganti bahasa

- Lokasi: header, di sebelah kiri tombol "Contact Me" (desktop) dan di menu mobile.
- Bentuk: dua segmen `ID | EN` dalam satu kotak `border-2 border-ink rounded-xs`. Segmen aktif `bg-sky`, ditandai `aria-current="true"`. Segmen lain berupa `Link` ke `switchPath(pathname)` dengan `hreflang` dan `lang` yang sesuai, plus `aria-label` "Baca dalam Bahasa Indonesia" / "Read in English".
- Tidak menyimpan preferensi. URL adalah satu-satunya sumber kebenaran.

### SEO (`src/components/Seo.jsx`, `index.html`, `public/`)

- `pageMetadata` dwibahasa. Judul dan deskripsi Indonesia ditulis untuk pencarian lokal, misalnya "Jasa Pembuatan Website" dan "Developer Web Aceh".
- `document.documentElement.lang` bernilai `id` atau `en`. `og:locale` bernilai `id_ID` atau `en_US`, dan `og:locale:alternate` berisi bahasa lain.
- Canonical selalu menunjuk ke URL bahasanya sendiri.
- Tiga `<link rel="alternate">`: `hreflang="id"` ke URL Indonesia, `hreflang="en"` ke URL `/en`, dan `hreflang="x-default"` ke URL Indonesia. Di halaman 404, ketiganya tidak dipasang.
- JSON-LD memakai teks dan URL bahasa aktif, dan menambahkan `inLanguage` pada `WebSite` serta `Article`.
- `index.html`: `lang="id"`, dengan judul dan meta description berbahasa Indonesia, karena inilah yang dilihat crawler sebelum JavaScript berjalan.
- `public/sitemap.xml`: setiap halaman muncul dua kali (ID dan EN), masing-masing dengan `xhtml:link` alternate `id`, `en`, dan `x-default`.
- `public/llms.txt`: tetap berbahasa Inggris, ditambah satu baris yang menyebut versi Indonesia di `/` dan versi Inggris di `/en`.
- `Seo.test.jsx` diperbarui: `/projects` menjadi metadata Indonesia, `/en/projects` metadata Inggris (`"Web Development Projects | Jabal Abdul Salam"`), plus tes untuk `hreflang` dan `lang`.

### Terjemahan

- Saya (builder) menulis draf bahasa Indonesia untuk semua teks, termasuk 3 artikel. Gayanya: bahasa Indonesia profesional dan santai, sapaan "Anda" untuk klien, dan istilah teknis umum tetap dalam bahasa Inggris (framework, deploy, responsive).
- Teks Inggris yang sudah ada tidak diubah.
- Pemilik meninjau draf sebelum cabang digabung. Ini titik cek kedua, lihat Proses.

### Proses

- Server: `public/.htaccess` yang ada sudah mengarahkan `/en/*` ke `index.html`; tidak perlu perubahan server.
- Cabang `i18n-id-en` dibuat dari `redesign-paper`, karena desain baru belum digabung ke `main`. Jangan push. Jangan stage `src/main.jsx` atau `docs/DESIGN.md`. Ke mana cabang ini digabung (ke `redesign-paper`, lalu `main`) diputuskan pemilik di akhir; `deploy.yml` men-deploy setiap push ke `main`.
- Titik cek 1: setelah routing, tombol, dan Home berfungsi dua bahasa. Tunjukkan di dev server.
- Titik cek 2: daftar semua teks Indonesia (data + kamus) ditinjau pemilik sebelum selesai.
- Selesai bila `npm run lint`, `npm test`, dan `npm run build` lulus, semua rute dicek di `/` dan `/en`, tidak ada teks bahasa lain yang tertinggal, dan tag `hreflang`/canonical benar di setiap rute.

## Diserahkan ke builder

Nama kunci di `messages.js`, struktur file di `src/i18n/`, kalimat terjemahan persis (lalu ditinjau pemilik), dan cara memasang route dua kali di `App.jsx`.
