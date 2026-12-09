import { useLocation } from "react-router-dom";

export const LANGS = ["id", "en"];
export const DEFAULT_LANG = "id";

export const langFromPath = (pathname) =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";

export const useLang = () => langFromPath(useLocation().pathname);

const stripEn = (pathname) => pathname.replace(/^\/en(?=\/|$)/, "") || "/";

export const localePath = (path, lang) => {
  if (lang !== "en") return path;
  return path === "/" ? "/en" : `/en${path}`;
};

export const switchPath = (pathname) =>
  langFromPath(pathname) === "en"
    ? stripEn(pathname).replace(/(.)\/$/, "$1")
    : localePath(pathname, "en");

export const pick = (value, lang) =>
  value && typeof value === "object" && "id" in value && "en" in value ? value[lang] : value;

const dateFormats = {
  id: new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
};

export const formatDate = (iso, lang) => dateFormats[lang].format(new Date(iso));
