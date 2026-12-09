# Redesign Portofolio: "Paper"

Tanggal: 2026-12-09
Referensi gaya: `docs/DESIGN.md` (style reference bergaya MotherDuck, neo-brutalist kertas krem)
Menggantikan: spec "Dark Console" (dibatalkan pemilik setelah melihat Home; dihapus di commit yang sama dengan file ini)

## Maksud

Pemilik mengganti tampilan portofolio ceikdo.com ke bahasa visual `docs/DESIGN.md`: kanvas krem, font monospace, sudut 2px, border gelap, bayangan keras tanpa blur, satu warna aksi biru. Stack tetap React 19 + Vite + Tailwind v4 + React Router 7. Situs personal: foto pemilik tetap pusat hero.

## Tujuan

- Semua halaman (Home, About, Projects, Service, Articles, ArticleDetail, Contact, NotFound) plus header/footer memakai gaya baru secara konsisten.
- Hero dibagi dua (keputusan pemilik, opsi A): teks kapital kiri, foto persegi kanan dalam bingkai putih bergaris + bayangan keras + label nama.
- Statistik hero (sudah dibangun: `getStats`) tetap, tampil sebagai sel bergaris.

## Non-goal

- Tidak mengubah teks/data (selain `careerStart` yang sudah ada).
- Tidak ada maskot bebek, ilustrasi coretan tangan, atau logo strip — itu identitas merek MotherDuck.
- Tidak ada mode gelap. Tidak ada dependency npm baru.
- Dashboard admin: proyek terpisah, dikerjakan setelah redesign ini.

## Anti-goal

- Situs terlihat seperti tiruan MotherDuck.
- Teks sulit dibaca: artikel panjang dalam monospace, atau warna kontras rendah.
- Regresi SEO, routing, aksesibilitas (skip-link, menu mobile, focus ring), atau mobile rusak.

## Pendekatan

1. **Lanjut di cabang yang sama (`redesign-paper`, dulu `redesign-dark-console`), timpa gaya gelap** — dipilih. Primitive (`Button`, `Tag`, `Section`, `Eyebrow`, `SectionHeading`, `PageHeader`), `getStats`, cleanup tes, dan 18 tes tetap; hanya token & kelas diganti.
2. Cabang baru dari `main` — ditolak: membuang fondasi yang masih valid tanpa manfaat.

## Keputusan

### Token (`src/index.css` `@theme`)

Jangan tempel `@theme` dari `docs/DESIGN.md` (`--spacing-*`, `--text-body`, `--radius-sm` bentrok/menimpa skala Tailwind).

| Token | Nilai | Peran |
|---|---|---|
| `--color-paper` | `#f4efea` | kanvas |
| `--color-chalk` | `#f8f8f7` | permukaan sekunder (jarang) |
| `--color-ice` | `#ebf9ff` | hover tombol sekunder |
| `--color-ink` | `#383838` | semua teks utama, border, bayangan |
| `--color-muted` | `#5c5c5c` | teks sekunder (AA di krem & putih); `#a1a1a1` hanya untuk border nonaktif |
| `--color-sky` | `#6fc2ff` | satu-satunya isi tombol aksi, nav aktif |
| `--color-canary` | `#ffde00` | marquee, kartu CTA, badge status |
| `--color-orange` | `#ff9538` | cadangan aksen (jarang) |
| `--color-coral` `--color-peach` `--color-teal` `--color-lilac` `--color-lime` `--color-periwinkle` `--color-steel` `--color-marigold` | `#f38e84` `#f5b161` `#38c1b0` `#b291de` `#b3c419` `#7597ee` `#84a6bc` `#e1c427` | border "pensil warna" bergiliran |
| `--shadow-hard` | `-6px 6px 0 0 #383838` | satu-satunya bayangan |
| `--font-mono` | `"JetBrains Mono", ui-monospace, monospace` | semua teks |
| `--font-sans` | `"Inter", ui-sans-serif, system-ui, sans-serif` | hanya isi artikel |

Hapus semua token gelap (`ink-deep`, `mint`, `pulse`, dll., `--radius-card`, `--radius-panel`, `--shadow-soft`). Sudut: `rounded-xs` (bawaan Tailwind v4 = 2px) atau tanpa radius. `body`: `bg-paper text-ink font-mono`, `letter-spacing: 0.02em`. Focus ring: `outline-2 outline-sky` + offset. `index.html`: Google Fonts `JetBrains Mono` (wght 300..600) + `Inter` (wght 400..600); `theme-color` `#f4efea`.

### Aturan visual

- Border 2px `ink` pada kartu, tombol, input; nav pakai border bawah 1px.
- Bayangan keras pada tombol & kartu interaktif. Hover tombol: geser `-translate-x-1.5 translate-y-1.5` dan bayangan hilang (efek ditekan). Hormati `prefers-reduced-motion` (tanpa geser).
- Biru `sky` hanya untuk tombol utama, nav aktif, titik timeline. Teks di atas biru selalu `ink` (putih gagal kontras).
- Kuning `canary` untuk marquee, kartu CTA, badge status; teks `ink`.
- Warna pelangi hanya untuk border tile/tag yang berulang, bergiliran berdasarkan indeks.
- Heading: huruf kapital, weight 300–500. Hero display 56px weight 300 uppercase. Body 14–16px weight 400. Minimal 12px untuk konten.
- Tanpa gradien, blur, atau bayangan lembut.
- Ritme: band krem dan band putih bergantian, full-bleed, dibatasi garis 2px `ink`. Kartu di band krem berwarna putih; kartu di band putih berwarna krem. Tidak ada kartu putih di band putih.

### Primitive (`src/components/ui.jsx`) — API tetap, nilai berubah

- `Container`: tetap `max-w-[1200px]`.
- `Button` varian: `solid` (bg-sky, border-2 ink, teks ink, shadow-hard), `ghost` (bg-white, border-2 ink, teks ink, shadow-hard), `ghost-dark` dihapus (tidak ada lagi permukaan gelap; pemanggil pakai `ghost`). Semua `rounded-xs`, weight 500, 14px, kapital.
- `Tag({ tone, accent })`: `rounded-xs border-2 bg-white text-ink text-xs`, warna border dari `accent` (salah satu nama warna pelangi) atau `ink` bila kosong. Prop `tone` dihapus.
- `Eyebrow`: 12px kapital, `text-muted`; prop `tone` dihapus.
- `Section({ tone = "paper" })`: `tone` = `"paper" | "white"`. Full-bleed `<section>` dengan `border-t-2 border-ink`, bg sesuai tone, `py-20`, isi di `Container`.
- `SectionHeading`: judul kapital 32–40px weight 400; deskripsi `text-muted`; link "View All" teks ink bergaris bawah. Prop `tone` dihapus.
- `PageHeader`: di krem, eyebrow + judul kapital.
- Baru: `rainbow` (array 8 nama warna pelangi, urutan seperti tabel) diekspor dari `ui.jsx` untuk dipakai bergiliran.
- Baru: `Marquee({ items })` — strip `bg-canary border-y-2 border-ink`, teks kapital 18px weight 600, bergulir horizontal lewat animasi CSS; berhenti (statis) saat `prefers-reduced-motion`; isi duplikat untuk loop diberi `aria-hidden`.

### Peta halaman

**Header** — bar putih, `border-b border-ink`, tetap sticky (referensi tidak sticky; sticky dipertahankan agar navigasi mudah — keputusan builder). Logo: kotak `bg-sky border-2 border-ink` berisi huruf awal + nama weight 600. Nav 12–13px kapital weight 500; aktif `bg-sky` dengan border. Tombol "Contact Me" `solid` kecil tanpa bayangan. Menu mobile putih bergaris; perilaku Escape/klik-luar/aria tetap.

**Footer** — putih, `border-t-2 border-ink`, judul kolom weight 600, link ink, copyright `text-muted` 12px.

**Home**:
1. Hero (krem): kiri — badge status `bg-canary border-2` kapital, nama 56px weight 300 kapital, role, ringkasan `text-muted`, tombol `solid` "View Projects" + `ghost` "Contact Me". Kanan — foto `aspect-square` dalam bingkai putih `border-2 border-ink shadow-hard`, label nama putih bergaris di pojok kiri bawah (nama weight 600 + role). Di bawah: baris statistik 4 sel bergaris (`border-2 border-ink bg-white`), angka 40px weight 300, label 12px kapital `text-muted`.
2. Marquee: "Open to new projects", "WordPress", "React", "Laravel", "Tailwind CSS" (dari status + nama grup/teknologi — builder ambil dari `profile.status` + `stack`).
3. Services (band putih): kartu krem `border-2 shadow-hard`, harga weight 600.
4. Stack (band krem): tile putih dengan border pelangi bergiliran, ikon ink.
5. Featured Projects (band putih): `ProjectCard` krem, gambar dibingkai garis bawah 2px.
6. Experience + Education (band krem): garis timeline 2px ink, titik `bg-sky border-2 border-ink` persegi.
7. Articles (band putih): `ArticleCard` krem.
8. CTA (band krem): kartu `bg-canary border-2 shadow-hard`, tombol email `ghost` (`break-all`), WhatsApp `solid`.

**About** — PageHeader, paragraf, lalu Stack, Experience, CTA.
**Projects / Articles / Service** — PageHeader (krem), grid di band putih dengan kartu krem.
**ArticleDetail** — meta + judul (mono) di krem; isi di kartu putih `border-2 shadow-hard`, teks `font-sans` 16–18px leading 1.7. Microdata tetap.
**Contact** — hero krem; langkah 01–03 kartu putih bergaris, nomor di kotak `bg-sky`; FAQ & kartu kontak di band putih dengan kartu krem.
**NotFound** — "404" display weight 300, tombol `solid`.

**Komponen bersama** — `SocialLinks` ikon ink, hover dalam kotak `bg-sky` atau warna muted→ink (builder). `ProjectCard` fallback gambar gagal: huruf di `bg-paper`. `prop tone` di `SocialLinks` dihapus.

### Proses

- Cabang `redesign-paper`, dari `main` lewat commit yang sudah ada. Jangan push. Jangan stage `src/main.jsx`.
- `docs/DESIGN.md` milik pemilik, tidak di-commit oleh builder.
- Titik cek: setelah token, primitive, Layout, Hero, Marquee, dan Home selesai, jalankan dev server dan tunjukkan ke pemilik sebelum halaman lain.
- Selesai bila: `npm run lint`, `npm test`, `npm run build` lulus; semua halaman dicek visual 375px & 1280px; navigasi keyboard bekerja; tidak ada sisa kelas gelap (`ink-deep`, `mint`, `pulse`, `text-white/`, `rounded-card`, `rounded-panel`).

## Diserahkan ke builder

Kelas persis, durasi animasi marquee, ukuran ikon, struktur JSX internal, pembagian commit.
