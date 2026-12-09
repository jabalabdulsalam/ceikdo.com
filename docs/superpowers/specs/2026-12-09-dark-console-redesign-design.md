# Redesign Portofolio: "Dark Console"

Tanggal: 2026-12-09
Referensi gaya: `docs/DESIGN.md` (style reference bergaya Sauce Labs)

## Maksud

Pemilik ingin tampilan situs portofolio ceikdo.com diganti dari gaya minimal putih + ungu (`#2b217d`, font Sora) ke bahasa visual di `docs/DESIGN.md`: kanvas gelap obsidian, satu aksen hijau neon untuk aksi, kartu terang mint bersudut besar, tombol pil, eyebrow label kapital. Stack tetap React 19 + Vite + Tailwind v4 + React Router 7.

Ini situs personal, bukan situs produk. Referensi diterjemahkan: wajah pemilik (foto) tetap jadi pusat hero, karena klien menyewa orangnya.

## Tujuan

- Semua halaman (Home, About, Projects, Service, Articles, ArticleDetail, Contact, NotFound) plus header dan footer memakai gaya baru secara konsisten.
- Ritme gelap/terang sesuai `docs/DESIGN.md`: bagian struktural di kanvas gelap, konten detail di panel mint yang "mengambang" di kanvas gelap.
- Hero: foto dipertahankan, ditambah baris statistik hijau.

## Non-goal

- Tidak mengubah teks, salinan, atau struktur data (kecuali satu field baru `careerStart`, lihat Hero).
- Tidak ada mode terang / toggle tema.
- Tidak ada halaman baru, ilustrasi isometrik, logo bar klien, atau announcement bar.
- Tidak menambah dependency npm.

## Anti-goal (gagal walau "jalan")

- Hijau dipakai di mana-mana sampai kehilangan bobot sinyal.
- Teks panjang (artikel, FAQ, deskripsi layanan) sulit dibaca.
- Regresi SEO, routing, aksesibilitas (skip-link, menu mobile, focus ring), atau tampilan rusak di mobile.

## Pendekatan yang dipertimbangkan

1. **Bangun ulang token + primitive dulu, lalu restyle semua halaman dalam satu cabang** — dipilih. Hasil konsisten; ritme gelap/terang dirancang untuk seluruh situs sekaligus.
2. Bertahap: Layout + Home dulu, review, baru halaman lain — ditolak pemilik; lebih lambat.
3. Mode gelap + terang dengan toggle — dicoret; ruang lingkup hampir dua kali lipat dan referensi memang dark-only.

## Keputusan pemilik

- Hero opsi A: foto tetap, di kartu gelap bersudut besar, dengan baris statistik hijau di bawah.
- Pendekatan 1.

## Keputusan builder/penulis (boleh dikoreksi pemilik)

### Token (`src/index.css`)

Ganti isi `@theme`. **Jangan** tempel blok `@theme` dari `docs/DESIGN.md`: `--spacing-8: 8px`, `--radius-lg`, `--radius-2xl`, `--radius-3xl`, `--shadow-md` menimpa skala bawaan Tailwind dan merusak kelas yang ada. Pakai nama yang tidak bentrok:

| Token | Nilai | Peran |
|---|---|---|
| `--color-ink` | `#132322` | kanvas utama, teks di panel terang |
| `--color-ink-deep` | `#0e1a19` | kartu gelap bersarang |
| `--color-ink-darkest` | `#070f0f` | overlay / kontras maksimum (jarang) |
| `--color-mint` | `#edf7f5` | panel konten terang |
| `--color-pulse` | `#3ddc91` | aksi utama, state aktif, angka statistik |
| `--color-pulse-soft` | `#97ddbc` | aksen lembut non-aksi |
| `--color-signal` | `#ffcd48` | cadangan, kemungkinan tidak terpakai |
| `--color-fog` | `#d0d3d3` | border di permukaan terang |
| `--color-graphite` | `#424f4f` | teks sekunder di permukaan terang |
| `--radius-card` | `20px` | kartu kecil (`rounded-card`) |
| `--radius-panel` | `60px` | panel besar (`rounded-panel`); turunkan ke ~32px di mobile |
| `--shadow-soft` | `rgba(0,0,0,0.04) 1px 0px 9px 2px` | satu-satunya bayangan |
| `--font-sans` | `"Geist", ui-sans-serif, system-ui, sans-serif` | semua teks (pengganti gratis Aeonik, dipilih pemilik 2026-12-09) |

Hapus `--color-accent` dan `--color-accent-soft`; semua pemakaian `accent` di 14 file di `src` diganti.

`body`: `bg-ink text-white`. Focus ring: `outline-pulse`. `index.html`: ganti link Google Fonts Sora ke Geist (`wght` 400..500), dan `theme-color` ke `#132322`.

### Aturan visual

- Berat font: body 400, heading/display 500. Tidak ada `font-bold`/`font-extrabold`. Tracking heading sedikit negatif.
- Ukuran display hero ~64px di desktop (`text-5xl` mobile).
- Eyebrow: 12px (bukan 9px — terlalu kecil), uppercase, `tracking-[0.05em]`. Hijau di permukaan gelap, `ink` di panel terang.
- Hijau hanya untuk: tombol utama, nav aktif, hover link, angka statistik, titik status "Open to new projects". Tidak untuk dekorasi, titik timeline, atau border.
- Hijau tidak pernah sebagai teks di atas putih/mint (kontras gagal).
- Teks sekunder di gelap minimal `text-white/70`. Teks sekunder di terang pakai `graphite`, bukan `#828786` (gagal AA di mint).
- Tanpa gradien. Tanpa bayangan selain `shadow-soft`. Kedalaman dari beda luminance.
- Panel terang tidak boleh bersebelahan langsung tanpa celah kanvas gelap di antaranya.

### Primitive (`src/components/ui.jsx`)

- `Container`: max-width ~1200px (`max-w-[1200px]` atau `max-w-6xl` tetap; builder pilih).
- `Button` varian: `solid` (bg-pulse, teks ink, pil), `ghost` (border 1.5px putih, teks putih), `ghost-dark` (border ink, teks ink — untuk di dalam panel terang). Varian `light`/`outline` lama dihapus; pemanggil disesuaikan.
- `Tag`: butuh dua tone — di gelap (`bg-ink-deep text-white/80`) dan di terang (`bg-white text-ink border-fog`). Bentuk API (prop `tone` atau lainnya) diserahkan ke builder.
- `Section`: hapus `border-t`; spasi vertikal ~80px. Tambah cara untuk merender panel mint (`Panel` atau prop di `Section`).
- `Eyebrow` baru. `SectionHeading` menerima eyebrow opsional dan bekerja di gelap maupun terang.
- `PageHeader`: di kanvas gelap, dengan eyebrow.

### Peta halaman

**Header** — bar gelap `ink`, tanpa border. Logo kiri (huruf awal di kotak `pulse` teks ink), nav tengah `text-white/70`, aktif `text-pulse`, tombol "Contact Me" pil `solid`. Menu mobile gelap; perilaku Escape/klik-luar/aria tetap.

**Footer** — gelap `ink-deep` atau `ink`, teks `white/70`, link hover `pulse`.

**Home**, urutan section tetap:
1. Hero (gelap): kiri teks — badge status (titik hijau), nama display, role, ringkasan, tombol `solid` "View Projects" + `ghost` "Contact Me". Kanan foto di kartu `ink-deep` `rounded-panel`. Di bawah: baris statistik tanpa kontainer — angka `pulse` 48px weight 500, label eyebrow `white/60`. Statistik dihitung dari data:
   - `projects.length` → "Projects delivered"
   - tahun berjalan − `profile.careerStart` (tambahkan `careerStart: 2019` ke `profile.js`) → "Years building", tampil "7+"
   - `services.length` → "Services"
   - `articles.length` → "Articles"
   Baris "Follow me" + SocialLinks tetap di bawah hero.
2. Services (panel mint): kartu layanan putih `rounded-card`, harga teks `ink` weight 500, tanda ✓ `graphite`.
3. Stack (gelap): grup teknologi sebagai tile `ink-deep` `rounded-card`, ikon `white/60` hover putih.
4. Featured Projects (panel mint): `ProjectCard` putih.
5. Experience + Education (gelap): timeline garis `white/15`, titik `pulse-soft` atau putih, periode `white/60`.
6. Articles (panel mint): `ArticleCard` putih.
7. CTA (gelap): kartu `ink-deep` `rounded-panel`, tombol email `solid`, WhatsApp `ghost`.

**About** — PageHeader gelap, paragraf `white/80`, lalu Stack, Experience, CTA seperti di Home.

**Projects / Articles / Service** — PageHeader gelap, grid kartu di dalam satu panel mint.

**ArticleDetail** — meta + judul + excerpt di kanvas gelap; isi artikel di panel mint `max-w-3xl`, teks `ink`, nyaman dibaca. Microdata `itemScope` dipertahankan.

**Contact** — hero gelap (eyebrow, judul, tombol `solid` WhatsApp + `ghost` email). Kartu langkah 01–03 sebagai tile `ink-deep`, nomor `pulse`. FAQ dan kartu kontak di panel mint. Kelas `accent` inline diganti.

**NotFound** — gelap, "404" display, tombol `solid`.

**Komponen bersama**: `SocialLinks` dan ikon teknologi mewarisi warna dari konteks (`white/60` di gelap, `graphite` di terang), hover `pulse` di gelap / `ink` di terang. `ProjectCard` tetap menangani gambar gagal; placeholder huruf pakai `bg-mint text-ink/30`. Hover kartu: border/shadow halus, tanpa efek angkat berlebihan.

### Proses

- Kerja di cabang baru `redesign-dark-console` yang dibuat dari `main` (commit terbaru `e556a53`); digabung kembali ke `main` setelah selesai. Perubahan belum ter-commit di `src/main.jsx` tidak disentuh dan tidak ikut commit.
- Titik cek: setelah token, `ui.jsx`, Layout, dan Home selesai, jalankan dev server dan tunjukkan ke pemilik sebelum lanjut ke halaman lain.
- Selesai bila: `npm run lint`, `npm test`, `npm run build` lulus; semua halaman dicek visual di 375px dan ≥1280px; navigasi keyboard (skip-link, menu mobile, focus ring) bekerja.

## Diserahkan ke builder

- Kelas Tailwind persis, struktur JSX internal, dan pembagian commit.
- Bentuk API untuk tone `Tag` dan panel.
- Nilai radius panel di breakpoint kecil, spasi detail, dan ukuran ikon.
- Transisi hover ringan (tetap hormati `prefers-reduced-motion`).
