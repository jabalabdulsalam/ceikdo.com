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

const pages = (
  <>
    <Route index element={<Home />} />
    <Route path='about' element={<About />} />
    <Route path='projects' element={<Projects />} />
    <Route path='service' element={<Service />} />
    <Route path='articles' element={<Articles />} />
    <Route path='articles/:slug' element={<ArticleDetail />} />
    <Route path='contact' element={<Contact />} />
    <Route path='*' element={<NotFound />} />
  </>
);

export function AppRoutes() {
  return (
    <Routes>
      <Route path='/en' element={<Layout />}>
        {pages}
      </Route>
      <Route path='/' element={<Layout />}>
        {pages}
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Seo />
      <AppRoutes />
    </BrowserRouter>
  );
}
