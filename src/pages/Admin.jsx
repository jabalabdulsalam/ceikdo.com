import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase.js";
import { useContent } from "../content.jsx";
import { Container, pressable } from "../components/ui.jsx";
import Markdown from "../components/Markdown.jsx";
import { fromForm, slugify, tables, toForm } from "../admin/schema.js";

const input = "w-full rounded-xs border-2 border-ink bg-white px-3 py-2 text-sm";
const btn = `inline-flex items-center justify-center rounded-xs border-2 border-ink px-4 py-2 text-sm font-medium uppercase disabled:opacity-50 ${pressable}`;
const solid = `${btn} bg-brand text-white`;
const ghost = `${btn} bg-white text-ink`;

export default function Admin() {
  const [session, setSession] = useState();

  useEffect(() => {
    document.title = "Admin - Jabal Abdul Salam";
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <div className='min-h-screen bg-paper text-ink'>
      {session === undefined ? null : session ? <Dashboard email={session.user.email} /> : <Login />}
    </div>
  );
}

function Login() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({ email: form.get("email"), password: form.get("password") });
    setBusy(false);
    if (error) setError("Email atau password salah.");
  };

  return (
    <Container className='max-w-sm py-24'>
      <form onSubmit={submit} className='space-y-4 border-2 border-ink bg-white p-6 shadow-hard'>
        <h1 className='text-2xl font-light uppercase'>Masuk Admin</h1>
        <label className='block text-sm'>
          Email
          <input name='email' type='email' autoComplete='username' required className={`${input} mt-1`} />
        </label>
        <label className='block text-sm'>
          Password
          <input name='password' type='password' autoComplete='current-password' required className={`${input} mt-1`} />
        </label>
        {error && <p role='alert' className='text-sm text-red-700'>{error}</p>}
        <button disabled={busy} className={`${solid} w-full`}>{busy ? "Memproses…" : "Masuk"}</button>
      </form>
    </Container>
  );
}

function Dashboard({ email }) {
  const content = useContent();
  const [table, setTable] = useState("projects");
  const [editing, setEditing] = useState(null);

  return (
    <Container className='py-10'>
      <header className='mb-8 flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink pb-4'>
        <h1 className='text-2xl font-light uppercase'>Dashboard</h1>
        <div className='flex items-center gap-4 text-sm'>
          <span className='text-muted'>{email}</span>
          <a href='/' className='underline underline-offset-4'>Lihat situs</a>
          <button onClick={() => supabase.auth.signOut()} className={ghost}>Keluar</button>
        </div>
      </header>

      {editing ? (
        <Editor
          table={table}
          row={editing}
          onDone={() => {
            setEditing(null);
            content.reload();
          }}
        />
      ) : (
        <>
          <nav className='mb-6 flex flex-wrap gap-2'>
            {Object.entries(tables).map(([key, t]) => (
              <button
                key={key}
                onClick={() => setTable(key)}
                aria-pressed={table === key}
                className={`rounded-xs border-2 px-3 py-1 text-sm font-medium uppercase ${table === key ? "border-ink bg-brand text-white" : "border-transparent hover:border-ink"}`}
              >
                {t.label} ({content[key].length})
              </button>
            ))}
          </nav>
          {content.status === "error" && <p role='alert' className='mb-4 text-red-700'>Gagal memuat data dari Supabase.</p>}
          <List table={table} rows={content[table]} onEdit={setEditing} onChange={content.reload} />
        </>
      )}
    </Container>
  );
}

function List({ table, rows, onEdit, onChange }) {
  const { label, summary } = tables[table];

  const remove = async (row) => {
    if (!window.confirm(`Hapus "${summary(row)}"?`)) return;
    const { error } = await supabase.from(table).delete().eq("id", row.id);
    if (error) window.alert(`Gagal menghapus: ${error.message}`);
    onChange();
  };

  return (
    <div className='border-2 border-ink bg-white shadow-hard'>
      <div className='flex items-center justify-between border-b-2 border-ink p-4'>
        <h2 className='font-medium uppercase'>{label}</h2>
        <button onClick={() => onEdit({})} className={solid}>+ Tambah</button>
      </div>
      <ul>
        {rows.map((row) => (
          <li key={row.id} className='flex items-center justify-between gap-4 border-b border-ink/20 px-4 py-3 last:border-0'>
            <span>{summary(row)}</span>
            <span className='flex shrink-0 gap-3 text-sm'>
              <button onClick={() => onEdit(row)} className='underline underline-offset-4'>Edit</button>
              <button onClick={() => remove(row)} className='text-red-700 underline underline-offset-4'>Hapus</button>
            </span>
          </li>
        ))}
        {rows.length === 0 && <li className='px-4 py-6 text-sm text-muted'>Belum ada data.</li>}
      </ul>
    </div>
  );
}

function Editor({ table, row, onDone }) {
  const [form, setForm] = useState(() => toForm(table, row));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isNew = !row.id;
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const setTitle = (title) =>
    setForm((f) => ({ ...f, title, ...(isNew && "slug" in f && f.slug === slugify(f.title.en) ? { slug: slugify(title.en) } : {}) }));

  const save = async (e) => {
    e.preventDefault();
    const result = fromForm(table, form);
    if (result.error) return setError(result.error);
    setBusy(true);
    const query = isNew ? supabase.from(table).insert(result.row) : supabase.from(table).update(result.row).eq("id", row.id);
    const { error } = await query;
    setBusy(false);
    if (error) return setError(error.code === "23505" ? "Slug sudah dipakai, ganti dengan yang lain." : `Gagal menyimpan: ${error.message}`);
    onDone();
  };

  return (
    <form onSubmit={save} className='space-y-6 border-2 border-ink bg-white p-6 shadow-hard'>
      <h2 className='text-xl font-light uppercase'>
        {isNew ? "Tambah" : "Edit"} {tables[table].label}
      </h2>
      {tables[table].fields.map((f) => (
        <Field key={f.key} field={f} value={form[f.key]} onChange={(v) => (f.key === "title" ? setTitle(v) : set(f.key, v))} slug={form.slug} />
      ))}
      {error && <p role='alert' className='text-sm text-red-700'>{error}</p>}
      <div className='flex gap-3'>
        <button disabled={busy} className={solid}>{busy ? "Menyimpan…" : "Simpan"}</button>
        <button type='button' onClick={onDone} className={ghost}>Batal</button>
      </div>
    </form>
  );
}

function Field({ field, value, onChange, slug }) {
  const { type, label } = field;

  if (["bi", "bitext", "bimd", "bilist"].includes(type)) {
    return (
      <fieldset>
        <legend className='mb-2 text-sm font-medium uppercase'>{label}</legend>
        <div className='grid gap-4 md:grid-cols-2'>
          {["id", "en"].map((lang) => (
            <BiInput key={lang} type={type} lang={lang} value={value[lang]} onChange={(v) => onChange({ ...value, [lang]: v })} />
          ))}
        </div>
      </fieldset>
    );
  }

  if (type === "image") return <ImageInput label={label} value={value} onChange={onChange} slug={slug} />;

  return (
    <label className='block text-sm font-medium uppercase'>
      {label}
      <input
        type={{ number: "number", date: "date", url: "url" }[type] ?? "text"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={!field.optional && type !== "list"}
        className={`${input} mt-1 font-normal normal-case`}
      />
    </label>
  );
}

function BiInput({ type, lang, value, onChange }) {
  const [preview, setPreview] = useState(false);
  const cls = `${input} mt-1 font-normal normal-case`;
  const tag = <span className='text-xs text-muted'>{lang.toUpperCase()}</span>;

  if (type === "bi") {
    return (
      <label className='block'>
        {tag}
        <input value={value} onChange={(e) => onChange(e.target.value)} required className={cls} />
      </label>
    );
  }

  return (
    <div>
      <div className='flex items-center justify-between'>
        {tag}
        {type === "bimd" && (
          <button type='button' onClick={() => setPreview(!preview)} className='text-xs underline underline-offset-4'>
            {preview ? "Edit" : "Preview"}
          </button>
        )}
      </div>
      {preview ? (
        <div className='mt-1 min-h-96 border-2 border-ink p-4 leading-[1.7]'>
          <Markdown>{value}</Markdown>
        </div>
      ) : (
        <textarea
          aria-label={lang.toUpperCase()}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={type !== "bilist"}
          rows={type === "bimd" ? 20 : 4}
          className={`${cls} ${type === "bimd" ? "font-mono" : ""}`}
        />
      )}
    </div>
  );
}

async function toWebp(file, maxWidth = 1600) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxWidth / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Konversi WebP gagal"))), "image/webp", 0.85),
  );
}

function ImageInput({ label, value, onChange, slug }) {
  const [status, setStatus] = useState("");

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus("Mengunggah…");
    try {
      const path = `projects/${slug || "image"}-${Date.now()}.webp`;
      const { error } = await supabase.storage.from("images").upload(path, await toWebp(file), { contentType: "image/webp" });
      if (error) throw error;
      onChange(supabase.storage.from("images").getPublicUrl(path).data.publicUrl);
      setStatus("");
    } catch (err) {
      setStatus(`Gagal mengunggah: ${err.message}`);
    }
  };

  return (
    <div className='text-sm'>
      <p className='font-medium uppercase'>{label}</p>
      {value && <img src={value} alt='' className='mt-2 aspect-video w-64 border-2 border-ink object-cover object-top' />}
      <div className='mt-2 flex flex-wrap items-center gap-3'>
        <input type='file' accept='image/*' onChange={upload} aria-label={label} />
        {value && (
          <button type='button' onClick={() => onChange("")} className='text-red-700 underline underline-offset-4'>
            Hapus gambar
          </button>
        )}
      </div>
      {status && <p role='status' className='mt-1 text-muted'>{status}</p>}
    </div>
  );
}
