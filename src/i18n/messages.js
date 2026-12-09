import { useLang } from "./lang.js";

export const messages = {
  id: {
    "nav.about": "Tentang",
    "nav.projects": "Proyek",
    "nav.service": "Layanan",
    "nav.articles": "Artikel",
    "nav.contact": "Kontak",
    "nav.contactMe": "Hubungi Saya",
  },
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.service": "Service",
    "nav.articles": "Articles",
    "nav.contact": "Contact",
    "nav.contactMe": "Contact Me",
  },
};

export function useT() {
  const lang = useLang();
  return (key) => messages[lang][key];
}
