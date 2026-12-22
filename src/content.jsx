import { createContext, useCallback, useContext, useEffect, useState } from "react";

const empty = { status: "loading", projects: [], services: [], articles: [], reload: () => {} };
export const ContentContext = createContext(empty);

export const useContent = () => useContext(ContentContext);

// Plain REST reads keep supabase-js out of the public bundle; only /admin loads it.
async function get(path) {
  const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: import.meta.env.VITE_SUPABASE_ANON_KEY },
  });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

export async function fetchContent() {
  const [projects, services, articles] = await Promise.all([
    get("projects?select=*&order=sort"),
    get("services?select=*&order=sort"),
    get("articles?select=*&order=date.desc"),
  ]);
  return { projects, services, articles };
}

export function ContentProvider({ children }) {
  const [state, setState] = useState(empty);

  const reload = useCallback(
    () =>
      fetchContent().then(
        (data) => setState({ status: "ready", ...data }),
        () => setState((s) => ({ ...s, status: "error" })),
      ),
    [],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  return <ContentContext.Provider value={{ ...state, reload }}>{children}</ContentContext.Provider>;
}

export const readMinutes = (markdown) => Math.max(1, Math.round(markdown.split(/\s+/).filter(Boolean).length / 200));

export const readTime = (markdown, lang) =>
  lang === "id" ? `${readMinutes(markdown)} menit baca` : `${readMinutes(markdown)} min read`;
