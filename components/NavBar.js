'use client';

import { useState } from 'react';

export default function NavBar({ navItems }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <a href="#home" className="space-y-1 text-sm font-semibold uppercase tracking-[0.22em] text-white/90">
          <span className="text-xl font-display tracking-[0.16em] text-amber-300">Melt In Cafe</span>
          <span className="block text-xs text-white/60">ಮೆಲ್ಟ್ ಇನ್ ಕೆಫೆ</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-white/70 transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a href="#reserve" className="rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-slate-950 shadow-glow transition hover:-translate-y-0.5">
            Reserve
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="relative h-5 w-5">
            <span className={`absolute left-0 top-1/2 h-0.5 w-full bg-white transition ${menuOpen ? 'rotate-45' : '-translate-y-1.5'}`} />
            <span className={`absolute left-0 top-1/2 h-0.5 w-full bg-white transition ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 top-1/2 h-0.5 w-full bg-white transition ${menuOpen ? '-rotate-45' : 'translate-y-1.5'}`} />
          </span>
        </button>
      </div>

      <div className={`md:hidden ${menuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'} pointer-events-auto absolute inset-x-0 top-full z-40 transition-all duration-300`}>
        <div className="rounded-b-[32px] border border-white/10 bg-slate-950/95 p-6 shadow-soft backdrop-blur-xl">
          <nav className="space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base font-medium text-white/90 transition hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-6">
            <a href="#reserve" onClick={() => setMenuOpen(false)} className="inline-flex w-full justify-center rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-slate-950 transition hover:-translate-y-0.5">
              Reserve Table
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
