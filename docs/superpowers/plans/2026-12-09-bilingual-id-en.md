# Bilingual ID/EN Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Serve the portfolio in Indonesian at `/…` (default) and English at `/en/…`, with an ID|EN switch in the navbar and SEO tags for both languages.

**Architecture:** The language comes from the URL only, through a small `src/i18n/` module: `useLang`, path helpers, `pick`, a date formatter, and a `messages` dictionary with `useT`. Every translatable data field becomes `{ id, en }`. Every component reads its text through `pick(value, lang)` or `t(key)`. Routes are mounted twice, under `/` and `/en`. `Seo.jsx` emits language-specific metadata plus `hreflang` alternates.

**Tech Stack:** React 19, React Router 7, Vite 6, Tailwind v4, Vitest 5 + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-09-bilingual-id-en-design.md`

## Global Constraints

- Branch `i18n-id-en`. **Never `git push`.** Never stage `src/main.jsx` or `docs/DESIGN.md`. Stage files by name.
- No new npm dependencies. No i18n library.
- Language comes from the URL only. No browser-language or IP redirect. No stored preference.
- Do not translate: slugs, URLs, image paths, technology names, university names, client project names, or personal names. Everything else visible to a visitor is bilingual, including agency names ("Dinas Perumahan Rakyat dan Kawasan Permukiman Kabupaten Nagan Raya"), "Present"→"Sekarang", and degree names.
- Existing English copy stays verbatim as the `en` value.
- Indonesian style: professional but relaxed. Address the client as "Anda". Common tech terms stay in English (framework, deploy, responsive).
- Prices: `id` "Mulai dari Rp2.500.000" style, `en` unchanged.
- Article `date` is ISO `YYYY-MM-DD`, shown through `formatDate(iso, lang)`.
- The paper design classes stay unchanged. This plan only changes text and links.

## Review Focus

1. **Language switch on a nested page:** on `/articles/<slug>`, switching goes to `/en/articles/<slug>` and back. Tested in Task 1.
2. **Unknown paths:** `/en/xyz` shows the English 404, `/xyz` shows the Indonesian 404, and `/en/` behaves like `/en`. Tested in Task 2.
3. **Internal links in English mode stay under `/en`:** this covers cards, the logo, "View All", hero buttons, the footer, and back links. Tested in Task 4.
4. **404 pages get no `hreflang` alternates** and stay `noindex`. Tested in Task 5.
5. **Indonesian date formatting:** `2026-10-10` shows as `10 Okt 2026` in `id` and `Oct 10, 2026` in `en`. Tested in Task 1.

---

### Task 1: i18n core

**Files:** Create `src/i18n/lang.js`, `src/i18n/messages.js`, `src/i18n/i18n.test.js`.

**Interfaces — Produces:**
- `LANGS = ["id", "en"]`, `DEFAULT_LANG = "id"`.
- `langFromPath(pathname: string) -> "id" | "en"`: `"en"` iff pathname is `/en` or starts with `/en/`.
- `useLang() -> "id" | "en"`: wraps `langFromPath(useLocation().pathname)`.
- `localePath(path: string, lang) -> string`: `("/about","en")→"/en/about"`, `("/","en")→"/en"`, `("/about","id")→"/about"`.
- `switchPath(pathname: string) -> string`: `"/about"→"/en/about"`, `"/en/about"→"/about"`, `"/en"`/`"/en/"`→`"/"`, `"/"`→`"/en"`.
- `pick(value, lang)`: returns `value[lang]` for an object that has `id` and `en`, otherwise returns `value`.
- `formatDate(iso: string, lang) -> string`: uses `Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })`.
- `messages = { id: {...}, en: {...} }` with string values. `useT() -> (key: string) => string`. In this task, seed it with only the nav keys `nav.about`, `nav.projects`, `nav.service`, `nav.articles`, `nav.contact`, `nav.contactMe`. Tasks 2–5 add keys.

- [ ] **Step 1: Tests** in `i18n.test.js`:
  - `langFromPath`: `"/"`→`"id"`, `"/about"`→`"id"`, `"/en"`→`"en"`, `"/en/"`→`"en"`, `"/en/articles/x"`→`"en"`, `"/english"`→`"id"`.
  - `localePath` and `switchPath` produce every pair listed in Interfaces, plus `switchPath("/articles/abc")`→`"/en/articles/abc"`.
  - `pick({ id: "a", en: "b" }, "en")`→`"b"`, and `pick("React", "id")`→`"React"`.
  - `formatDate("2026-10-10", "id")`→`"10 Okt 2026"`, and `formatDate("2026-10-10", "en")`→`"Oct 10, 2026"`.
  - `Object.keys(messages.id).sort()` equals `Object.keys(messages.en).sort()`, and every value is a non-empty string.
- [ ] **Step 2:** Run `npx vitest run src/i18n`. Expected: FAIL, because the modules are missing.
- [ ] **Step 3:** Implement the Interfaces.
- [ ] **Step 4:** Run `npx vitest run src/i18n`. Expected: PASS. If Node's ICU prints `"10 Okt 2026"` with a different abbreviation, record the actual output as a ruling and assert that.
- [ ] **Step 5:** Commit: `git add src/i18n && git commit -m "feat: add URL-based i18n core"`

### Task 2: Routes, locale links, language switch

**Files:** Modify `src/App.jsx`, `src/components/Layout.jsx`, `src/components/ui.jsx`, `src/components/Layout.test.jsx`. Create `src/components/LanguageSwitch.jsx` and `src/App.test.jsx`.

**Interfaces:**
- Consumes the Task 1 helpers.
- Produces:
  - `LocaleLink({ to, ...props })` and `LocaleNavLink({ to, ...props })`, exported from `ui.jsx`. They call `localePath(to, useLang())`.
  - `Button`, `SectionHeading`, and the Layout nav use them internally.
  - The `NavLink` for the home route needs `end`.
  - `LanguageSwitch()` is a two-segment `ID | EN` control.

- [ ] **Step 1: Tests:**
  - `App.test.jsx`: export the route tree from `App.jsx` as `AppRoutes` (without `BrowserRouter`). Render it in `MemoryRouter` at `/en/xyz`, `/xyz`, and `/en/`. The first two render "404". `/en/` renders the Home hero (find `profile.name`).
  - `Layout.test.jsx`, rendered at `/en/about`: the nav link "About" has `href="/en/about"`, and the logo link has `href="/en"`. The switch link has `href="/about"`, `hreflang="id"`, and `aria-label="Baca dalam Bahasa Indonesia"`. The EN segment has `aria-current="true"`. Rendered at `/about`: the "Tentang" nav link has `href="/about"`, and the switch link points to `/en/about`.
- [ ] **Step 2:** Run `npx vitest run src/App.test.jsx src/components/Layout.test.jsx`. Expected: FAIL.
- [ ] **Step 3:** In `App.jsx`, extract `AppRoutes`. Write a `pages` fragment once, then mount it under `<Route path="/" element={<Layout/>}>` and again under `<Route path="/en" element={<Layout/>}>`. Nav labels come from `t("nav.*")`, with `id` values "Tentang", "Proyek", "Layanan", "Artikel", "Kontak", "Hubungi Saya". Place `LanguageSwitch` left of the desktop Contact Me button and at the top of the mobile menu. Segment style: `rounded-xs border-2 border-ink`, with the active segment `bg-sky`.
- [ ] **Step 4:** Run `npx vitest run`. Expected: PASS.
- [ ] **Step 5:** Commit: `git add src/App.jsx src/App.test.jsx src/components/Layout.jsx src/components/Layout.test.jsx src/components/LanguageSwitch.jsx src/components/ui.jsx && git commit -m "feat: mount routes under / and /en with language switch"`

### Task 3: Bilingual data and translations

**Files:**
- Modify `src/data/profile.js`, `src/data/cta.js`, `src/data/portfolio.js`, and `src/data/stats.js` with its test.
- Create `src/data/contact.js` (the `steps` and `faqs` moved out of `Contact.jsx`) and `src/data/data.test.js`.
- Update the consumers: `Hero`, `ServiceGrid`, `Stack`, `ProjectCard`, `Experience`, `Education`, `ArticleCard`, `Cta`, `ArticleDetail`, `Contact`, and `Home` (marquee).

**Interfaces:**
- Consumes `pick`, `formatDate`, `useT`.
- Produces:
  - Data fields as `{ id, en }`, following the spec's "Data dwibahasa" section.
  - `getStats(...)` returns `[{ value, labelKey }]` with keys `stats.projects`, `stats.years`, `stats.services`, `stats.articles`, added to `messages`.
  - `contact.js` exports `steps` and `faqs`.

- [ ] **Step 1: Tests** in `data.test.js`:
  - Walk every export of `profile`, `cta`, `portfolio`, and `contact`. Every object with exactly the keys `id` and `en` has both values as non-empty strings, and `id !== en`. Allowlist identical pairs only for proper nouns, if any appear.
  - Every `articles[].date` matches `/^\d{4}-\d{2}-\d{2}$/`.
  - The English values of `articles[0].title`, `services[0].price`, and `experience[0].period` equal the current strings verbatim.
  - `experience[0].period.id` equals `"2024 – Sekarang"`.
  - Update `stats.test.js` to expect `labelKey`s.
- [ ] **Step 2:** Run `npx vitest run src/data`. Expected: FAIL.
- [ ] **Step 3:** Convert the data. Write the Indonesian drafts for every field, including the full body of all three articles. Update each consumer to `pick(field, lang)`, render dates with `formatDate`, and have Hero render `t(stat.labelKey)`.
- [ ] **Step 4:** Run `npx vitest run && npm run lint`. Expected: PASS. Fix any component test that asserted English copy by rendering it under an `/en` `MemoryRouter`.
- [ ] **Step 5:** Commit: `git add src/data src/components src/pages && git commit -m "feat: bilingual content data with Indonesian translations"` (`git add` the directories only after checking that `git status` lists nothing unexpected).

### Task 4: Interface copy on all pages (checkpoint 1)

**Files:** Modify `src/pages/{Home,About,Projects,Service,Articles,ArticleDetail,Contact,NotFound}.jsx`, `src/components/{Hero,Stack,Experience,Education,ArticleCard,ProjectCard,Layout}.jsx`, and `src/i18n/messages.js`. Create `src/pages/Home.test.jsx`.

**Interfaces — Consumes:** `useT`, `LocaleLink`.

- [ ] **Step 1: Tests** in `Home.test.jsx`, rendering `AppRoutes` at `/en`:
  - every `a[href^="/"]` href starts with `/en`;
  - "Services & Pricing" is present.

  Then render at `/`: "Layanan & Harga" is present, and "Services & Pricing" is absent.
- [ ] **Step 2:** Run `npx vitest run src/pages/Home.test.jsx`. Expected: FAIL.
- [ ] **Step 3:** Move every hard-coded visible string into `messages`, with the `en` values verbatim. This covers:
  - section titles, descriptions, and eyebrows, plus "View All";
  - hero buttons, "Follow me", "Read →", and the back links;
  - footer headings and the copyright line;
  - PageHeader copy, Contact headings and paragraphs, the 404 text;
  - `alt` and `aria-label` text.

  Replace raw internal `Link` with `LocaleLink`.
- [ ] **Step 4:** Run `npx vitest run && npm run lint`. Expected: PASS.
- [ ] **Step 5:** Commit: `git add src/pages src/components src/i18n && git commit -m "feat: translate interface copy on all pages"`
- [ ] **Step 6: Checkpoint 1.** Start the dev server and screenshot `/` and `/en` at 1280px and 375px. Show the owner the switch and both Home versions. Stop until the owner approves.

### Task 5: SEO

**Files:** Modify `src/components/Seo.jsx`, `src/components/Seo.test.jsx`, `index.html`, `public/sitemap.xml`, `public/llms.txt`.

**Interfaces — Consumes:** `langFromPath`, `switchPath`, `pick`, the bilingual `articles`/`profile`.

- [ ] **Step 1: Tests** in `Seo.test.jsx`:
  - `/en/projects`: title is `"Web Development Projects | Jabal Abdul Salam"`, `document.documentElement.lang` is `"en"`, and canonical is `https://ceikdo.com/en/projects`.
  - `/projects`: `lang` is `"id"`, the title is the Indonesian title, and `og:locale` is `"id_ID"`.
  - `/about`: `link[rel=alternate][hreflang=id]` is `https://ceikdo.com/about`, `hreflang=en` is `https://ceikdo.com/en/about`, and `hreflang=x-default` is `https://ceikdo.com/about`.
  - `/en/xyz`: `robots` is `noindex, nofollow`, and there is no `link[rel=alternate][hreflang]`.
  - `/en/articles/<slug>`: the JSON-LD `Article` has `inLanguage` `"en"` and the English headline.
- [ ] **Step 2:** Run `npx vitest run src/components/Seo.test.jsx`. Expected: FAIL.
- [ ] **Step 3:** Implement the spec's "SEO" section. Key `pageMetadata` by the language-neutral path (strip `/en`). Remove the alternates when on a 404. Set `index.html` to `lang="id"` with the Indonesian home title and description. Make `sitemap.xml` list 9 pages × 2 languages, with the `xmlns:xhtml` alternates. Add one line to `llms.txt`.
- [ ] **Step 4:** Run `npx vitest run && npm run build`. Expected: PASS.
- [ ] **Step 5:** Commit: `git add src/components/Seo.jsx src/components/Seo.test.jsx index.html public/sitemap.xml public/llms.txt && git commit -m "feat: bilingual SEO with hreflang and sitemap alternates"`

### Task 6: Translation review (checkpoint 2) and final verification

- [ ] **Step 1:** Write `docs/superpowers/review/2026-12-09-terjemahan.md`: a two-column table (EN | ID) of every translated field and message key. Do not commit it; it is for the owner only.
- [ ] **Step 2: Checkpoint 2.** Ask the owner to review the Indonesian text. Apply their corrections, then commit: `git add src/data src/i18n && git commit -m "fix: apply owner translation review"`.
- [ ] **Step 3:** Run `npm run lint && npm test && npm run build`. Expected: all pass.
- [ ] **Step 4:** Screenshot all 8 routes under both `/` and `/en` at 375px. Check that `scrollWidth` is 375 on each (Indonesian text runs longer). Check that no English is left on the `id` pages and no Indonesian on the `en` pages. Do **not** push.
