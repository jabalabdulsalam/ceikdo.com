import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { articles } from "../data/portfolio.js";
import { profile } from "../data/profile.js";
import { langFromPath, localePath, neutralPath as toNeutralPath, pick } from "../i18n/lang.js";

const siteUrl = "https://ceikdo.com";
const defaultImage = `${siteUrl}${profile.photo}`;
const locales = { id: "id_ID", en: "en_US" };

const pageMetadata = {
  "/": {
    id: {
      title: "Jasa Pembuatan Website di Aceh | Jabal Abdul Salam",
      description:
        "Jasa bikin website company profile, portal berita, dan sistem informasi di Aceh dan seluruh Indonesia. Langsung dikerjakan developernya, harga mulai Rp2,5 juta.",
    },
    en: {
      title: "Jabal Abdul Salam | Full-Stack Web Developer",
      description:
        "Jabal Abdul Salam is a full-stack web developer based in Aceh, Indonesia, specializing in WordPress, React, Laravel, and professional business websites.",
    },
  },
  "/about": {
    id: {
      title: "Tentang Jabal Abdul Salam | Developer Web Aceh",
      description:
        "Kenalan dengan Jabal Abdul Salam, full-stack web developer dari Aceh yang bikin website dan aplikasi web sejak 2019.",
    },
    en: {
      title: "About Jabal Abdul Salam | Full-Stack Web Developer",
      description:
        "Learn about Jabal Abdul Salam, a full-stack web developer from Aceh, Indonesia, building modern websites and web apps.",
    },
  },
  "/projects": {
    id: {
      title: "Portofolio Pembuatan Website | Jabal Abdul Salam",
      description:
        "Lihat website company profile, portal berita, dan aplikasi web yang sudah dibuat Jabal Abdul Salam pakai WordPress, React, dan Laravel.",
    },
    en: {
      title: "Web Development Projects | Jabal Abdul Salam",
      description:
        "Explore websites and web apps built by Jabal Abdul Salam using WordPress, React, Laravel, and modern web technologies.",
    },
  },
  "/service": {
    id: {
      title: "Harga Jasa Pembuatan Website | WordPress, React & Laravel",
      description:
        "Jasa pembuatan website company profile mulai Rp2,5 juta, portal berita mulai Rp4 juta, dan sistem informasi mulai Rp8 juta untuk bisnis dan organisasi.",
    },
    en: {
      title: "Website Development Services | WordPress, React & Laravel",
      description:
        "Professional website development services for businesses and organizations, including WordPress, React, Laravel, and company profile websites.",
    },
  },
  "/articles": {
    id: {
      title: "Artikel Pengembangan Web & AI | Jabal Abdul Salam",
      description:
        "Artikel praktis seputar web development, software engineering, AI, WordPress, React, Laravel, dan Edge AI.",
    },
    en: {
      title: "Web Development & AI Articles | Jabal Abdul Salam",
      description:
        "Practical articles about web development, software engineering, artificial intelligence, WordPress, React, Laravel, and Edge AI.",
    },
  },
  "/contact": {
    id: {
      title: "Hubungi Developer Web di Aceh | Jabal Abdul Salam",
      description:
        "Hubungi Jabal Abdul Salam untuk bikin website, WordPress, React, Laravel, atau aplikasi web. Biasanya dibalas dalam satu hari kerja.",
    },
    en: {
      title: "Contact a Full-Stack Web Developer in Indonesia",
      description:
        "Contact Jabal Abdul Salam for professional website development, WordPress, React, Laravel, and custom web app projects.",
    },
  },
};

const notFoundMetadata = {
  id: { title: "Halaman Tidak Ditemukan | Jabal Abdul Salam", description: "Halaman yang kamu cari nggak ada." },
  en: { title: "Page Not Found | Jabal Abdul Salam", description: "The requested page could not be found." },
};

const breadcrumbHome = { id: "Beranda", en: "Home" };
const breadcrumbArticles = { id: "Artikel", en: "Articles" };

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

function setAlternates(alternates) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());

  for (const [hreflang, href] of alternates) {
    const element = document.createElement("link");
    element.setAttribute("rel", "alternate");
    element.setAttribute("hreflang", hreflang);
    element.setAttribute("href", href);
    document.head.appendChild(element);
  }
}

function setStructuredData(data) {
  let element = document.head.querySelector("#structured-data");

  if (!element) {
    element = document.createElement("script");
    element.id = "structured-data";
    element.type = "application/ld+json";
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(data);
}

function createPersonSchema(lang) {
  return {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    jobTitle: profile.role,
    description: pick(profile.summary, lang),
    image: defaultImage,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nagan Raya",
      addressRegion: "Aceh",
      addressCountry: "ID",
    },
    sameAs: profile.socials.map((social) => social.href),
  };
}

const absolute = (path) => `${siteUrl}${path === "/" ? "/" : path}`;

export default function Seo() {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  const routable = toNeutralPath(pathname);
  const neutralPath = routable ?? pathname;
  const slug = routable?.match(/^\/articles\/([^/]+)$/)?.[1] ?? null;
  const article = slug ? articles.find((item) => item.slug === slug) : null;
  const page = routable ? pageMetadata[routable] : undefined;
  const indexable = Boolean(article || page);
  const metadata = article
    ? { title: `${pick(article.title, lang)} | Jabal Abdul Salam`, description: pick(article.excerpt, lang) }
    : page?.[lang] || notFoundMetadata[lang];
  const canonicalUrl = routable ? absolute(localePath(routable, lang)) : absolute(pathname);
  const idUrl = absolute(localePath(neutralPath, "id"));
  const enUrl = absolute(localePath(neutralPath, "en"));
  const socialImage = article?.image ? `${siteUrl}${article.image}` : defaultImage;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = metadata.title;

    setMeta("name", "description", metadata.description);
    setMeta("name", "author", profile.name);
    setMeta("name", "robots", indexable ? "index, follow" : "noindex, nofollow");
    setMeta("property", "og:type", article ? "article" : "website");
    setMeta("property", "og:locale", locales[lang]);
    setMeta("property", "og:locale:alternate", locales[lang === "id" ? "en" : "id"]);
    setMeta("property", "og:site_name", "Jabal Abdul Salam");
    setMeta("property", "og:title", metadata.title);
    setMeta("property", "og:description", metadata.description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", socialImage);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", metadata.title);
    setMeta("name", "twitter:description", metadata.description);
    setMeta("name", "twitter:image", socialImage);
    setLink("canonical", canonicalUrl);
    setAlternates(
      indexable
        ? [
            ["id", idUrl],
            ["en", enUrl],
            ["x-default", idUrl],
          ]
        : [],
    );

    const graph = [
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "Jabal Abdul Salam", url: siteUrl, inLanguage: ["id", "en"] },
      createPersonSchema(lang),
    ];

    if (neutralPath === "/service") {
      graph.push({
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#professional-service`,
        name: "Jabal Abdul Salam Web Development Services",
        url: canonicalUrl,
        image: socialImage,
        description: metadata.description,
        areaServed: ["Aceh", "Indonesia", "Worldwide"],
        provider: { "@id": `${siteUrl}/#person` },
      });
    }

    if (article) {
      graph.push({
        "@type": "Article",
        "@id": `${canonicalUrl}/#article`,
        headline: pick(article.title, lang),
        description: pick(article.excerpt, lang),
        inLanguage: lang,
        datePublished: article.date,
        author: { "@id": `${siteUrl}/#person` },
        mainEntityOfPage: canonicalUrl,
        image: defaultImage,
      });
    }

    const homeUrl = absolute(localePath("/", lang));
    const breadcrumbItems = [{ "@type": "ListItem", position: 1, name: breadcrumbHome[lang], item: homeUrl }];
    if (article) {
      breadcrumbItems.push(
        { "@type": "ListItem", position: 2, name: breadcrumbArticles[lang], item: absolute(localePath("/articles", lang)) },
        { "@type": "ListItem", position: 3, name: pick(article.title, lang), item: canonicalUrl },
      );
    } else if (neutralPath !== "/") {
      breadcrumbItems.push({
        "@type": "ListItem",
        position: 2,
        name: metadata.title.split(" | ")[0],
        item: canonicalUrl,
      });
    }

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}/#breadcrumb`,
      itemListElement: breadcrumbItems,
    });

    setStructuredData({ "@context": "https://schema.org", "@graph": graph });
  }, [article, lang, indexable, canonicalUrl, idUrl, enUrl, metadata.description, metadata.title, neutralPath, socialImage]);

  return null;
}
