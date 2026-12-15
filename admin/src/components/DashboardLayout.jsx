import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { getValidToken } from '../auth.js';

// Decode the username already stored in the admin login token.
function getAdminUsername() {
  const token = getValidToken();
  if (!token) return 'Admin';

  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.username || payload.name || payload.sub || 'Admin';
  } catch {
    return 'Admin';
  }
}

// Keep navigation and the page header consistent across admin pages.
export default function DashboardLayout({ children, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const pageTitle = pathname.startsWith('/enquiries/') ? 'Enquiry details' : pathname === '/dashboard' ? 'Dashboard' : pathname.startsWith('/services') ? 'Services' : pathname.startsWith('/projects') ? 'Projects' : 'Enquiries';
  const username = getAdminUsername();

  const navClass = ({ isActive }) => `flex items-center rounded-xl px-4 py-3 text-sm font-semibold no-underline transition ${isActive ? 'bg-lime/60 text-green' : 'text-muted hover:bg-white hover:text-ink'}`;

  return (
    <div className="min-h-screen bg-paper md:flex md:h-screen md:overflow-hidden">
      {menuOpen && <button aria-label="Close menu" className="fixed inset-0 z-20 bg-ink/30 md:hidden" onClick={() => setMenuOpen(false)} />}

      <aside className={`${menuOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-30 flex w-72 flex-col border-r border-line bg-white p-5 transition-transform md:fixed md:translate-x-0`}>
        <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="mb-10 flex items-center gap-3 px-2 no-underline">
          <span className="grid size-10 place-items-center rounded-full bg-green text-sm font-bold tracking-widest text-white">N</span>
          <span>
            <span className="block font-display text-base font-extrabold tracking-tight text-ink">NORTHLINE</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Admin workspace</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="space-y-2">
          <NavLink to="/dashboard" className={navClass} onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
          <NavLink to="/enquiries" className={({ isActive }) => navClass({ isActive: isActive || pathname.startsWith('/enquiries/') })} onClick={() => setMenuOpen(false)}>Enquiries</NavLink>
          <NavLink to="/services" className={navClass} onClick={() => setMenuOpen(false)}>Services</NavLink>
          <NavLink to="/projects" className={navClass} onClick={() => setMenuOpen(false)}>Projects</NavLink>
        </nav>

        <button onClick={onLogout} className="mt-auto rounded-xl px-4 py-3 text-left text-sm font-semibold text-muted transition hover:bg-paper hover:text-green">Logout</button>
      </aside>

      <div className="min-w-0 flex-1 md:ml-72 md:h-screen md:overflow-y-auto">
        <header className="sticky top-0 z-10 flex min-h-20 items-center justify-between gap-4 border-b border-line bg-paper/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)} className="grid size-10 place-items-center rounded-xl border border-line text-green md:hidden">
              <span aria-hidden="true" className="text-xl">☰</span>
            </button>
            <h1 className="font-display text-lg font-bold text-ink sm:text-xl">{pageTitle}</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-semibold text-muted sm:block">{username}</span>
            <button onClick={onLogout} className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-green transition hover:border-green hover:bg-white">Logout</button>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">{children}</main>
      </div>
    </div>
  );
}
