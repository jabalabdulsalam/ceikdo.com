import { ContentContext } from "../content.jsx";

const bi = (id, en) => ({ id, en });

export const fixture = {
  status: "ready",
  reload: () => {},
  projects: [
    { id: "p1", slug: "demo", title: bi("Demo", "Demo"), category: bi("Website Company Profile", "Company Profile Website"), period: "2026", url: "https://example.com", image: null, description: bi("Deskripsi", "Description"), tech: ["React"], sort: 0 },
  ],
  services: [
    { id: "s1", title: bi("Sistem Informasi", "Information Systems"), description: bi("Deskripsi", "Description"), features: [bi("Login", "Login")], price: bi("Mulai Rp8 juta", "Starting at IDR 8,000,000"), sort: 0 },
  ],
  articles: [
    { id: "a1", slug: "hello-world", title: bi("Halo Dunia", "Hello World"), category: "Backend", date: "2026-10-10", excerpt: bi("Ringkasan", "Summary"), body: bi("## Pembuka\n\nIsi **tebal**.", "## Introduction\n\nBody **bold**.") },
  ],
};

export const WithContent = ({ value = fixture, children }) => (
  <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
);
