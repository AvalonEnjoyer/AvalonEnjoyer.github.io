import { lazy, Suspense, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import Home from './pages/Home';
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
export default function App() {
  useEffect(() => {
    // Static page navigation can resolve the hash before React creates the target.
    const frame = requestAnimationFrame(() => {
      document
        .getElementById(window.location.hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const relative = window.location.pathname
    .slice(import.meta.env.BASE_URL.length)
    .replace(/\/+$/, '');
  const home = relative === '' || relative === 'index.html';
  const slug = relative.startsWith('projects/')
    ? relative.slice('projects/'.length).replace(/\/index\.html$/, '')
    : '__missing';
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {home ? (
          <Home />
        ) : (
          <Suspense
            fallback={
              <div className="shell loading" role="status">
                Loading project…
              </div>
            }
          >
            <CaseStudy slug={slug} />
          </Suspense>
        )}
      </main>
      <Footer />
    </>
  );
}
