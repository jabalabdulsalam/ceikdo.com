# Paper Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the whole portfolio from the abandoned dark theme to the cream-paper neo-brutalist language of `docs/DESIGN.md`.

**Architecture:** Swap the Tailwind v4 tokens in `src/index.css`. Re-skin the existing primitives in `ui.jsx`; the dark/light `tone` props go away because there is a single light theme with paper/white bands. Add `rainbow` and `Marquee`. Then restyle every component and page. `getStats`, the test cleanup, and the Layout behaviour tests from the earlier branch work stay.

**Tech Stack:** React 19, Vite 6, Tailwind CSS v4, React Router 7, Vitest 5 + Testing Library (jsdom).

**Spec:** `docs/superpowers/specs/2026-12-09-paper-redesign-design.md`

## Global Constraints

- Branch: `redesign-paper`. **Never `git push`.** Never stage `src/main.jsx` or `docs/DESIGN.md`. Stage files by name.
- Tokens: `paper #f4efea`, `chalk #f8f8f7`, `ice #ebf9ff`, `ink #383838`, `muted #5c5c5c`, `sky #6fc2ff`, `canary #ffde00`, `orange #ff9538`; rainbow `coral #f38e84`, `peach #f5b161`, `teal #38c1b0`, `lilac #b291de`, `lime #b3c419`, `periwinkle #7597ee`, `steel #84a6bc`, `marigold #e1c427`; `--shadow-hard: -6px 6px 0 0 #383838`; `--font-mono: "JetBrains Mono"`; `--font-sans: "Inter"` (article body only).
- Corners use `rounded-xs` (2px) or none. Borders are `border-2 border-ink`. The only shadow is `shadow-hard`. No gradients and no blur.
- Text on `sky` or `canary` is always `ink`. Secondary text is `text-muted`, never `#a1a1a1`.
- `sky` is used only for primary buttons, the active nav item, and the timeline/step markers.
- Headings are uppercase, weight 300–500. Content text is at least 12px.
- Do not paste the `@theme` block from `docs/DESIGN.md`.
- Do not change copy or data. No new npm dependencies.

## Review Focus

1. **Reduced motion:** with `prefers-reduced-motion`, the marquee must not scroll and buttons must not shift on hover. Pinned by a CSS check in Task 3 and a visual check in Task 8.
2. **Marquee and screen readers:** the duplicated loop copy is `aria-hidden`, so a screen reader reads each item once. Tested in Task 3.
3. **Mobile menu after the restyle:** the existing Layout tests must stay green. Tested in Task 4.
4. **Project image fails to load:** the letter placeholder shows on `bg-paper`. Tested in Task 6.
5. **Long strings at 375px:** the email button, long titles, and uppercase headings in mono, which runs wider, must not overflow. Visual check in Task 8.

---

### Task 1: Tokens and fonts

**Files:** Modify `src/index.css`, `index.html`. Delete `docs/superpowers/specs/2026-12-09-dark-console-redesign-design.md` (`git rm`). Commit the new spec and this plan.

**Interfaces — Produces:** the utilities `bg-paper`, `bg-chalk`, `bg-ice`, `text-ink`, `border-ink`, `text-muted`, `bg-sky`, `bg-canary`, `border-{coral|peach|teal|lilac|lime|periwinkle|steel|marigold}`, `shadow-hard`, `font-mono`, `font-sans`, and `outline-sky`.

- [ ] **Step 1:** Replace `@theme` with the Global Constraints tokens and remove every dark token. Set `body` to `@apply bg-paper text-ink font-mono antialiased; letter-spacing: 0.02em;`. Set the focus ring to `outline-2 outline-offset-2 outline-sky`. Keep the reduced-motion block.
- [ ] **Step 2:** In `index.html`, set the fonts link to `family=Inter:wght@400..600&family=JetBrains+Mono:wght@300..600&display=swap` and set `theme-color` to `#f4efea`.
- [ ] **Step 3:** Run `npm run build`. Expected: the build succeeds. Old classes such as `bg-pulse` silently resolve to nothing, and Tasks 2–7 replace them.
- [ ] **Step 4:** Commit with `git rm docs/superpowers/specs/2026-12-09-dark-console-redesign-design.md && git add src/index.css index.html docs/superpowers/specs/2026-12-09-paper-redesign-design.md docs/superpowers/plans/2026-12-09-paper-redesign.md && git commit -m "style: switch to paper design tokens and mono font"`

### Task 2: Primitives

**Files:** Modify `src/components/ui.jsx` and `src/components/ui.test.jsx`.

**Interfaces — Produces:**
- `rainbow: string[]`, which is `["coral","peach","teal","lilac","lime","periwinkle","steel","marigold"]`.
- `Button({ to, href, variant = "solid" | "ghost", className, children, ...rest })`. `solid` is `bg-sky`; `ghost` is `bg-white hover:bg-ice`. Both get `border-2 border-ink text-ink shadow-hard rounded-xs text-sm font-medium uppercase`, plus `hover:-translate-x-1.5 hover:translate-y-1.5 hover:shadow-none motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0`. It still throws when neither `to` nor `href` is given.
- `Tag({ accent, children })`: `rounded-xs border-2 bg-white px-2 py-0.5 text-xs text-ink`, with border `border-${accent}` when `accent` is set, otherwise `border-ink`. Use a static lookup map, because Tailwind needs literal class names.
- `Eyebrow({ className, children })`: `text-xs uppercase tracking-[0.08em] text-muted`.
- `Section({ tone = "paper" | "white", className, children })`: full-bleed `<section>` with `border-t-2 border-ink py-20` and `bg-paper` or `bg-white`, wrapping a `Container`.
- `SectionHeading({ title, description, to, linkLabel = "View All", eyebrow })`: uppercase title. No `tone` prop.
- `PageHeader({ title, description, eyebrow })`: uppercase title, weight 300.

- [ ] **Step 1: Rewrite the tests:**
  - `solid` has `bg-sky` and `shadow-hard`.
  - `ghost` has `bg-white`.
  - the existing throw test stays.
  - `Tag accent="teal"` has `border-teal`, and a plain `Tag` has `border-ink`.
  - `Section tone="white"` renders a `section` with `bg-white` and `border-t-2`, and the default tone has `bg-paper`.
  - `Eyebrow` has `text-muted`.
  - `rainbow` has length 8 and starts with `"coral"`.
- [ ] **Step 2:** Run `npx vitest run src/components/ui.test.jsx`. Expected: FAIL on the new classes and the `rainbow` import.
- [ ] **Step 3:** Implement the Interfaces.
- [ ] **Step 4:** Run `npx vitest run src/components/ui.test.jsx`. Expected: PASS.
- [ ] **Step 5:** Commit: `git add src/components/ui.jsx src/components/ui.test.jsx && git commit -m "style: re-skin primitives for paper design"`

### Task 3: Marquee

**Files:** Create `src/components/Marquee.jsx` and `src/components/Marquee.test.jsx`. Modify `src/index.css` to add the keyframes.

**Interfaces — Produces:** `Marquee({ items: string[] })`. It renders `<div className="overflow-hidden border-y-2 border-ink bg-canary">` containing a track with two copies of the list. The first copy is readable; the second has `aria-hidden="true"`. Items are uppercase, 18px, weight 600, separated by `✦` with `aria-hidden`. The track uses the class `marquee-track`. In `index.css`, `@keyframes marquee { to { transform: translateX(-50%) } }` and `.marquee-track { animation: marquee 30s linear infinite }` inside `@media (prefers-reduced-motion: no-preference)` only.

- [ ] **Step 1: Tests:**
  - Render `<Marquee items={["A","B"]}/>`. Exactly one non-hidden copy exists: `getAllByText("A")` has length 2, and one of them is inside `[aria-hidden="true"]`.
  - The root has class `bg-canary`.
  - Read `src/index.css` with `fs` and assert the `.marquee-track` animation rule sits inside `prefers-reduced-motion: no-preference`: the regex `/no-preference\)\s*\{[^@]*\.marquee-track/`.
- [ ] **Step 2:** Run `npx vitest run src/components/Marquee.test.jsx`. Expected: FAIL, because the module is missing.
- [ ] **Step 3:** Implement the component and the CSS.
- [ ] **Step 4:** Run `npx vitest run src/components/Marquee.test.jsx`. Expected: PASS.
- [ ] **Step 5:** Commit: `git add src/components/Marquee.jsx src/components/Marquee.test.jsx src/index.css && git commit -m "feat: add reduced-motion-safe marquee strip"`

### Task 4: Header, footer, social links

**Files:** Modify `src/components/Layout.jsx`, `src/components/Layout.test.jsx`, `src/components/SocialLinks.jsx`.

**Interfaces — Produces:** `SocialLinks({ className })`. The `tone` prop is removed. Icons are `text-ink`, and on hover they invert to `hover:bg-sky` inside a `p-1.5 rounded-xs border-2 border-transparent hover:border-ink` box.

- [ ] **Step 1:** In `Layout.test.jsx`, change the header class assertion to `bg-white` and `border-ink`. Keep the three menu behaviour tests unchanged.
- [ ] **Step 2:** Run `npx vitest run src/components/Layout.test.jsx`. Expected: only the class test FAILS.
- [ ] **Step 3:** Restyle per the spec's "Header" and "Footer" sections:
  - Header: white, `border-b border-ink`, sticky.
  - Logo: a `bg-sky border-2 border-ink` square with the letter, plus the name at weight 600.
  - Nav links: uppercase, 13px, weight 500, `px-2 py-1 rounded-xs`. Active is `bg-sky border-2 border-ink`; inactive has a transparent border.
  - Contact Me: `Button` `solid` with `shadow-none!` and compact padding.
  - Mobile toggle: `border-2 border-ink rounded-xs`. The mobile panel is white with `border-t border-ink`.
  - Footer: white with `border-t-2 border-ink`, headings weight 600, links ink with underline on hover, copyright `text-muted text-xs`.
  - Skip-link focus: `focus:bg-sky focus:text-ink focus:border-2 focus:border-ink`.
- [ ] **Step 4:** Run `npx vitest run src/components/Layout.test.jsx`. Expected: PASS.
- [ ] **Step 5:** Commit: `git add src/components/Layout.jsx src/components/Layout.test.jsx src/components/SocialLinks.jsx && git commit -m "style: paper header, footer and social links"`

### Task 5: Hero

**Files:** Modify `src/components/Hero.jsx` and `src/components/Hero.test.jsx`.

**Interfaces — Consumes:** `getStats`, `Button`, `SocialLinks`.

- [ ] **Step 1:** Extend the test. The existing stat and photo assertions stay. Add: the photo's closest ancestor with class `shadow-hard` exists, and a name label containing `profile.role` is present inside that frame (use `within(frame).getByText(profile.role)`).
- [ ] **Step 2:** Run `npx vitest run src/components/Hero.test.jsx`. Expected: FAIL on `shadow-hard`.
- [ ] **Step 3:** Build the left column:
  - badge `bg-canary border-2 border-ink rounded-xs text-xs uppercase font-semibold` with `profile.status`;
  - name `text-4xl sm:text-[56px] leading-none font-light uppercase`;
  - role `text-lg font-medium uppercase`;
  - summary `text-muted`;
  - `solid` "View Projects" and `ghost` "Contact Me".

  On the right, a frame `relative border-2 border-ink bg-white p-3 shadow-hard` holding an `aspect-square object-cover` image, plus a label `absolute -bottom-4 left-4 border-2 border-ink bg-white px-3 py-2` with the name (weight 600, `text-sm`) and the role (`text-xs text-muted`).

  Below that, a stats `<dl>` with 4 cells `border-2 border-ink bg-white p-5`: number `text-[40px] font-light`, label `text-xs uppercase text-muted`. Use 2 columns on mobile and 4 from `md`. Keep the "Follow me" row with `border-t-2 border-ink`.
- [ ] **Step 4:** Run `npx vitest run src/components/Hero.test.jsx`. Expected: PASS.
- [ ] **Step 5:** Commit: `git add src/components/Hero.jsx src/components/Hero.test.jsx && git commit -m "style: paper hero with framed portrait and stat cells"`

### Task 6: Home sections and cards (checkpoint)

**Files:** Modify `src/pages/Home.jsx`, `ServiceGrid.jsx`, `Stack.jsx`, `ProjectCard.jsx`, `ProjectCard.test.jsx`, `Experience.jsx`, `Education.jsx`, `ArticleCard.jsx`, `Cta.jsx` (all under `src/components/` except `Home.jsx`).

**Interfaces — Consumes:** `Section` tones, `Tag accent`, `rainbow`, `Marquee`.

- [ ] **Step 1:** Update `ProjectCard.test.jsx` so the placeholder letter's closest ancestor has class `bg-paper`, and no element has a class containing `mint` or `pulse`.
- [ ] **Step 2:** Run `npx vitest run src/components/ProjectCard.test.jsx`. Expected: FAIL.
- [ ] **Step 3:** Restyle per the spec's "Home" map:
  - `Home.jsx`: Hero, then `<Marquee items={[profile.status, ...stack.flatMap(g => g.items).slice(0, 8)]} />`. Services, Featured Projects, and Articles use `Section tone="white"`. Stack, Experience, Education, and Cta use the default paper tone. Remove `tone` from every `SectionHeading`.
  - White-band cards (`ServiceGrid`, `ProjectCard`, `ArticleCard`): `bg-paper border-2 border-ink rounded-xs`. Interactive cards get `shadow-hard` and a hover press. Text is ink, with secondary text muted.
  - `ProjectCard`: image with `border-b-2 border-ink`, placeholder `bg-paper`, tags with `accent={rainbow[i % 8]}`.
  - `Stack`: white tiles with `border-2` and `border-${rainbow[i]}` via a lookup, plus `shadow-hard`. Icons are ink.
  - `Experience` and `Education`: `border-l-2 border-ink` line, square `bg-sky border-2 border-ink` marker, period `text-muted text-xs uppercase`.
  - `ArticleCard`: tag accent cycles, "Read →" underlined.
  - `Cta`: `bg-canary border-2 border-ink shadow-hard p-8 sm:p-12` card, email `ghost` with `break-all`, WhatsApp `solid`.
- [ ] **Step 4:** Run `npx vitest run && npm run lint`. Expected: all tests pass and lint is clean.
- [ ] **Step 5:** Commit: `git add src/pages/Home.jsx src/components/{ServiceGrid,Stack,ProjectCard,ProjectCard.test,Experience,Education,ArticleCard,Cta}.jsx && git commit -m "style: paper home sections and cards"`
- [ ] **Step 6: Checkpoint.** Take screenshots of `/` at 1280px and 375px. Show the owner on the dev server. Stop until the owner approves.

### Task 7: Remaining pages

**Files:** Modify `src/pages/{About,Projects,Service,Articles,ArticleDetail,Contact,NotFound}.jsx`. Create `src/pages/ArticleDetail.test.jsx`.

- [ ] **Step 1: Tests:**
  - `/articles/<first slug>`: the `article[itemtype="https://schema.org/Article"]` has a closest ancestor with `shadow-hard`, and the article element has class `font-sans`.
  - `/articles/does-not-exist` renders "404".
- [ ] **Step 2:** Run `npx vitest run src/pages/ArticleDetail.test.jsx`. Expected: the first test FAILS and the 404 test passes.
- [ ] **Step 3:** Restyle per the spec's "Peta halaman":
  - About, Projects, Service, and Articles: PageHeader, then their grid in `Section tone="white"`.
  - ArticleDetail: body in a `bg-white border-2 border-ink shadow-hard p-6 sm:p-10` card, with the `font-sans text-base sm:text-lg leading-[1.7]` article.
  - Contact: step cards white with a number in a `bg-sky border-2` box; FAQ and contact cards in `Section tone="white"` as paper cards. Replace every `slate-*`, `accent`, `pulse`, `mint`, and `white/` class.
  - NotFound: "404" at `text-[56px] font-light`, with a `solid` button.
- [ ] **Step 4:** Run `npx vitest run`. Expected: all tests pass.
- [ ] **Step 5:** Commit: `git add src/pages/{About,Projects,Service,Articles,ArticleDetail,ArticleDetail.test,Contact,NotFound}.jsx && git commit -m "style: paper listing, article, contact and 404 pages"`

### Task 8: Final sweep and verification

- [ ] **Step 1:** Run `grep -rnE "ink-deep|mint|pulse|white/[0-9]|rounded-(card|panel|full|2xl|3xl)|shadow-(soft|lg)|slate-|accent|gradient" src`. Expected: no matches, apart from data strings or the word "accent" used as a `Tag` prop name. Fix any real hits.
- [ ] **Step 2:** Run `npm run lint && npm test && npm run build`. Expected: all three pass.
- [ ] **Step 3:** Take screenshots of every route at 375px and 1280px. For each, check:
  - there is no horizontal overflow;
  - no white card sits on a white band;
  - text on sky and canary is ink.

  Then emulate reduced motion and confirm the marquee is static.
- [ ] **Step 4:** Commit any fixes, naming files explicitly. Do **not** push.
