import { Building2, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // On the home page the navbar overlays the hero image.
  // On every other page it becomes a sticky white bar.
  const isHome = pathname === '/';
  const solidClass = isHome ? '' : 'hero-navbar--solid';

  const navLink = ({ isActive }: { isActive: boolean }) =>
    `nav-link-item text-sm font-semibold transition-all duration-200 px-4 py-1.5 rounded-full ${
      isActive ? 'nav-link-active bg-white text-secondary shadow-sm' : 'hover:bg-white/15'
    }`;

  const mobileNavLink = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 ${
      isActive ? 'bg-primary text-white' : 'text-slate-700 hover:text-primary'
    }`;

  return (
    <header className={`hero-navbar ${solidClass}`}>
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className={`nav-logo flex items-center gap-2 text-xl font-extrabold ${
            isHome ? 'text-white' : 'text-secondary'
          }`}
        >
          <Building2
            className={`h-7 w-7 ${isHome ? 'text-blue-300' : 'text-primary'}`}
            aria-hidden="true"
          />
          PropSpace
        </Link>

        {/* Mobile burger */}
        <button
          className={`nav-burger rounded-full p-2 md:hidden backdrop-blur-sm ${
            isHome ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Desktop nav pill */}
        <div
          className={`nav-pill hidden md:flex md:items-center md:gap-1 rounded-full px-2 py-1.5 border ${
            isHome
              ? 'bg-white/15 backdrop-blur-md border-white/20'
              : 'bg-blue-50 border-blue-100'
          }`}
        >
          <NavLink
            className={navLink}
            to="/"
            style={({ isActive }) =>
              isActive
                ? { background: isHome ? '#fff' : '#2563EB', color: isHome ? '#0f172a' : '#fff' }
                : { color: isHome ? 'rgba(255,255,255,0.9)' : '#475569' }
            }
          >
            Home
          </NavLink>
          <NavLink
            className={navLink}
            to="/properties"
            style={({ isActive }) =>
              isActive
                ? { background: isHome ? '#fff' : '#2563EB', color: isHome ? '#0f172a' : '#fff' }
                : { color: isHome ? 'rgba(255,255,255,0.9)' : '#475569' }
            }
          >
            Properties
          </NavLink>
          {user && (
            <NavLink
              className={navLink}
              to="/dashboard"
              style={({ isActive }) =>
                isActive
                  ? { background: isHome ? '#fff' : '#2563EB', color: isHome ? '#0f172a' : '#fff' }
                  : { color: isHome ? 'rgba(255,255,255,0.9)' : '#475569' }
              }
            >
              Dashboard
            </NavLink>
          )}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <button
              onClick={logout}
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700 active:scale-95"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className={`nav-cta-login text-sm font-semibold transition ${
                  isHome ? 'text-white/90 hover:text-white' : 'text-primary hover:text-blue-700'
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700 active:scale-95"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="absolute left-0 right-0 top-full z-20 flex flex-col gap-2 border-b border-slate-200 bg-white/97 backdrop-blur p-4 shadow-lg">
            <NavLink className={mobileNavLink} to="/" onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink className={mobileNavLink} to="/properties" onClick={() => setOpen(false)}>Properties</NavLink>
            {user ? (
              <>
                <NavLink className={mobileNavLink} to="/dashboard" onClick={() => setOpen(false)}>Dashboard</NavLink>
                <button
                  onClick={() => { logout(); setOpen(false); }}
                  className="mt-1 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-1 flex gap-2">
                <Link
                  to="/login"
                  className="flex-1 rounded-full border border-slate-200 px-4 py-2 text-center text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary transition"
                  onClick={() => setOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex-1 rounded-full bg-primary px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700 transition"
                  onClick={() => setOpen(false)}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
