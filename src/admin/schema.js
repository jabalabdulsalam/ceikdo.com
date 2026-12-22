// Field types: text, slug, number, date, url, image, list (comma-separated text[]),
// bi (ID+EN line), bitext (ID+EN paragraph), bimd (ID+EN Markdown), bilist (ID+EN, one item per line).
export const tables = {
  projects: {
    label: "Proyek",
    summary: (row) => row.title?.id,
    fields: [
      { key: "title", label: "Judul", type: "bi" },
      { key: "slug", label: "Slug", type: "slug" },
      { key: "category", label: "Kategori", type: "bi" },
      { key: "period", label: "Tahun", type: "text" },
      { key: "url", label: "Link website", type: "url", optional: true },
      { key: "image", label: "Screenshot", type: "image", optional: true },
      { key: "description", label: "Deskripsi", type: "bitext" },
      { key: "tech", label: "Teknologi (pisahkan dengan koma)", type: "list" },
      { key: "sort", label: "Urutan (kecil tampil duluan)", type: "number" },
    ],
  },
  services: {
    label: "Layanan",
    summary: (row) => row.title?.id,
    fields: [
      { key: "title", label: "Nama layanan", type: "bi" },
      { key: "description", label: "Deskripsi", type: "bitext" },
      { key: "features", label: "Fitur (satu per baris)", type: "bilist" },
      { key: "price", label: "Harga", type: "bi" },
      { key: "sort", label: "Urutan (kecil tampil duluan)", type: "number" },
    ],
  },
  articles: {
    label: "Artikel",
    summary: (row) => row.title?.id,
    fields: [
      { key: "title", label: "Judul", type: "bi" },
      { key: "slug", label: "Slug", type: "slug" },
      { key: "category", label: "Kategori", type: "text" },
      { key: "date", label: "Tanggal terbit", type: "date" },
      { key: "excerpt", label: "Ringkasan", type: "bitext" },
      { key: "body", label: "Isi (Markdown)", type: "bimd" },
    ],
  },
};

const BI = ["bi", "bitext", "bimd"];

export function toForm(table, row = {}) {
  const form = {};
  for (const f of tables[table].fields) {
    const v = row[f.key];
    if (BI.includes(f.type)) form[f.key] = { id: v?.id ?? "", en: v?.en ?? "" };
    else if (f.type === "bilist") form[f.key] = { id: (v ?? []).map((x) => x.id).join("\n"), en: (v ?? []).map((x) => x.en).join("\n") };
    else if (f.type === "list") form[f.key] = (v ?? []).join(", ");
    else if (f.type === "date") form[f.key] = v ?? new Date().toISOString().slice(0, 10);
    else if (f.type === "number") form[f.key] = String(v ?? 0);
    else form[f.key] = v ?? "";
  }
  return form;
}

const lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);

// Returns { row } ready for Supabase, or { error } with an Indonesian message.
export function fromForm(table, form) {
  const row = {};
  for (const f of tables[table].fields) {
    const v = form[f.key];
    if (BI.includes(f.type)) {
      const id = v.id.trim();
      const en = v.en.trim();
      if (!id || !en) return { error: `${f.label}: isi versi ID dan EN.` };
      row[f.key] = { id, en };
    } else if (f.type === "bilist") {
      const id = lines(v.id);
      const en = lines(v.en);
      if (id.length !== en.length) return { error: `${f.label}: jumlah baris ID (${id.length}) dan EN (${en.length}) harus sama.` };
      row[f.key] = id.map((x, i) => ({ id: x, en: en[i] }));
    } else if (f.type === "list") {
      row[f.key] = v.split(",").map((x) => x.trim()).filter(Boolean);
    } else if (f.type === "number") {
      row[f.key] = Number.parseInt(v, 10) || 0;
    } else {
      const s = v.trim();
      if (!s && !f.optional) return { error: `${f.label} wajib diisi.` };
      if (f.type === "slug" && !/^[a-z0-9-]+$/.test(s)) return { error: "Slug hanya boleh huruf kecil, angka, dan tanda minus." };
      if (f.type === "url" && s && !/^https?:\/\//.test(s)) return { error: `${f.label} harus diawali http:// atau https://.` };
      row[f.key] = s || null;
    }
  }
  return { row };
}

export const slugify = (s) =>
  s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
