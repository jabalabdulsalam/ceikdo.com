import { useLocation } from "react-router-dom";

export const LANGS = ["id", "en"];
export const DEFAULT_LANG = "id";

export const langFromPath = (pathname) =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";

export const useLang = () => langFromPath(useLocation().pathname);

export const SEGMENTS = {
  about: { id: "tentang", en: "about" },
  projects: { id: "proyek", en: "projects" },
  service: { id: "layanan", en: "service" },
  articles: { id: "artikel", en: "articles" },
  contact: { id: "kontak", en: "contact" },
};

const segmentFor = (lang, segment) =>
  Object.keys(SEGMENTS).find((key) => SEGMENTS[key][lang] === segment);

export const localePath = (path, lang) => {
  if (path === "/") return lang === "en" ? "/en" : "/";
  const [, first, ...rest] = path.split("/");
  const localized = ["", SEGMENTS[first]?.[lang] ?? first, ...rest].join("/");
  return lang === "en" ? `/en${localized}` : localized;
};

export const neutralPath = (pathname) => {
  const lang = langFromPath(pathname);
  const bare = (lang === "en" ? pathname.slice(3) : pathname).replace(/\/+$/, "") || "/";
  if (bare === "/") return "/";
  const [, first, ...rest] = bare.split("/");
  const key = segmentFor(lang, first);
  return key ? ["", key, ...rest].join("/") : null;
};

export const switchPath = (pathname) => {
  const other = langFromPath(pathname) === "en" ? "id" : "en";
  return localePath(neutralPath(pathname) ?? "/", other);
};

export const pick = (value, lang) =>
  value && typeof value === "object" && "id" in value && "en" in value ? value[lang] : value;

const dateFormats = {
  id: new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
};

export const formatDate = (iso, lang) => dateFormats[lang].format(new Date(iso));
