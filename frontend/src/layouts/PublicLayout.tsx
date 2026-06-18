import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';

export function PublicLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="min-h-screen bg-page">
      {/*
        On the home page the Navbar is absolutely positioned over the hero.
        Wrapping everything in a single `relative` div lets the absolute
        header sit on top of the hero without pushing page content down.

        On inner pages the Navbar is sticky (solid mode), so it naturally
        stays in flow and we don't need any wrapper tricks.
      */}
      {isHome ? (
        <div className="relative">
          <Navbar />
          <main className="page-transition">
            <Outlet />
          </main>
        </div>
      ) : (
        <>
          <Navbar />
          <main className="page-transition">
            <Outlet />
          </main>
        </>
      )}
      <Footer />
    </div>
  );
}
