import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import Blog, { BlogMain, BlogPiece } from './Blog';
import ErrorPage from './ErrorPage';
import Home from './Home';
import Projects from './Projects';
import Random from './Random';

export default function AppRoutes() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  // Start new pages at the top; leave back/forward to the browser's own scroll restoration
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/blog" element={<Blog />}>
        <Route index element={<BlogMain />} />
        <Route path=":piecePath" element={<BlogPiece />} />
      </Route>
      <Route path="/random" element={<Random />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}
