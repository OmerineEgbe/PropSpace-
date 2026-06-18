import {
  Building2,
  House,
  KeyRound,
  MapPin,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

/* ─── tiny inline search card ─── */
function HeroSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('search', query);
    if (type) params.set('propertyType', type);
    if (location) params.set('city', location);
    navigate(`/properties?${params.toString()}`);
  }

  const filterChips = ['All', 'City', 'House', 'Apartments', 'Residential'];
  // chips drive the propertyType filter via the search navigation

  const [activeChip, setActiveChip] = useState('All');

  return (
    <div className="hero-search-card">
      <p className="text-lg font-bold text-secondary mb-4">Find a best place</p>
      <form onSubmit={submit}>
        <div className="hero-search-row">
          {/* Looking for */}
          <div className="hero-search-field">
            <label className="hero-search-label">Looking for</label>
            <input
              value={type}
              onChange={(e) => setType(e.target.value)}
              placeholder="Enter Type"
              className="hero-search-input"
            />
          </div>
          {/* Price */}
          <div className="hero-search-field">
            <label className="hero-search-label">Enter Price</label>
            <input
              placeholder="Price"
              className="hero-search-input"
            />
          </div>
          {/* Location */}
          <div className="hero-search-field">
            <label className="hero-search-label">Location</label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, area…"
              className="hero-search-input"
            />
          </div>
          {/* Rooms */}
          <div className="hero-search-field">
            <label className="hero-search-label">Number Of Room</label>
            <input placeholder="# Room" className="hero-search-input" />
          </div>
        </div>

        {/* Filter chips + search button */}
        <div className="hero-search-footer">
          <div className="hero-filter-chips">
            <button type="button" className="hero-filter-icon" aria-label="More filters">
              <SlidersHorizontal className="h-4 w-4" />
            </button>
            {filterChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setActiveChip(chip)}
                className={`hero-chip ${activeChip === chip ? 'hero-chip-active' : ''}`}
              >
                {chip}
              </button>
            ))}
          </div>
          <button type="submit" className="hero-search-btn" aria-label="Search">
            <Search className="h-5 w-5" />
          </button>
        </div>
      </form>
    </div>
  );
}

/* ─── page ─── */
export function HomePage() {
  const categories = [
    { label: 'Apartment', icon: Building2 },
    { label: 'House', icon: House },
    { label: 'Studio', icon: KeyRound },
  ];

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-section" aria-label="Hero">
        {/* dark gradient overlay */}
        <div className="hero-overlay" />

        {/* content */}
        <div className="hero-inner">
          {/* category badges */}
          <div className="hero-badges">
            <span className="hero-badge hero-badge-active">Home</span>
            <span className="hero-badge">Apartments</span>
            <span className="hero-badge">Residential</span>
          </div>

          {/* heading */}
          <h1 className="hero-title">
            Your Trusted Real<br />
            <span className="hero-title-accent">Estate Partner</span>
          </h1>

          {/* subtext */}
          <p className="hero-subtitle">
            We connect buyers and sellers through a trusted platform with verified
            properties, transparent deals, and expert guidance, supporting you at
            every step.
          </p>

          {/* floating search card */}
          <HeroSearch />
        </div>
      </section>

      {/* ── Below-fold tagline ── */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-3xl font-extrabold text-secondary leading-tight">
            Your Primary home might<br />begin to feel left out
          </h2>
        </div>
        <div>
          <p className="text-slate-500 leading-relaxed">
            We connect buyers and sellers through a trusted platform with verified
            properties, transparent deals, and expert guidance, supporting you at
            every step.
          </p>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-secondary">Property Categories</h2>
          <p className="mt-2 text-slate-500">Browse by the property types supported by PropSpace.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {categories.map(({ label, icon: Icon }) => (
            <Link
              key={label}
              to={`/properties?propertyType=${label}`}
              className="group rounded-2xl bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition">
                <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-secondary">{label}</h3>
              <p className="mt-2 text-sm text-slate-500">
                Explore available {label.toLowerCase()} listings.
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-secondary py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 text-center sm:grid-cols-3 sm:px-6 lg:px-8">
          <div>
            <p className="text-4xl font-extrabold">24/7</p>
            <p className="mt-1 text-sm text-slate-400">Property access</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold">3</p>
            <p className="mt-1 text-sm text-slate-400">Listing categories</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold">100%</p>
            <p className="mt-1 text-sm text-slate-400">Owner-managed listings</p>
          </div>
        </div>
      </section>
    </>
  );
}
