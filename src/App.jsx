import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Seo from "./components/Seo.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Service from "./pages/Service.jsx";
import Articles from "./pages/Articles.jsx";
import ArticleDetail from "./pages/ArticleDetail.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import { SEGMENTS } from "./i18n/lang.js";
import { ContentProvider } from "./content.jsx";

const Admin = lazy(() => import("./pages/Admin.jsx"));

const pages = (lang) => {
  const path = (key) => SEGMENTS[key][lang];
  return (
    <>
      <Route index element={<Home />} />
      <Route path={path("about")} element={<About />} />
      <Route path={path("projects")} element={<Projects />} />
      <Route path={path("service")} element={<Service />} />
      <Route path={path("articles")} element={<Articles />} />
      <Route path={`${path("articles")}/:slug`} element={<ArticleDetail />} />
      <Route path={path("contact")} element={<Contact />} />
      <Route path='*' element={<NotFound />} />
    </>
  );
};

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path='/admin'
        element={
          <Suspense>
            <Admin />
          </Suspense>
        }
      />
      <Route path='/en' element={<Layout />}>
        {pages("en")}
      </Route>
      <Route path='/' element={<Layout />}>
        {pages("id")}
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ContentProvider>
        <Seo />
        <AppRoutes />
      </ContentProvider>
    </BrowserRouter>
  );
}
