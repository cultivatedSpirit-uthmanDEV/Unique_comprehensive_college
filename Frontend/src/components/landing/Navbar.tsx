import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, ShieldCheck, X } from 'lucide-react';
import { CrestwoodBrandMark } from '../common/CrestwoodBrandMark';

const NAV_LINKS = [
  { label: 'Identity & Values', href: '#identity' },
  { label: 'Academic Catalog', href: '#academics' },
  { label: 'News & Events', href: '#bulletin' },
  { label: 'Admissions Hub', href: '#admissions' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="bg-[#0B132B] px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-slate-200 sm:px-6">
        <span className="inline-flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>
            2027/2028 Admissions Open • Cambridge CAIE &amp; WAEC Dual-Track
            Accredited Institution
          </span>
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="focus:outline-none">
          <CrestwoodBrandMark variant="dark" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B132B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#admissions"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B132B] transition hover:border-slate-300 hover:bg-slate-50"
          >
            Inquire
          </a>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B132B] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#131E3A]"
          >
            <span>Portal Login</span>
            <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B132B]"
              >
                {item.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href="#admissions"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-[#0B132B]"
              >
                Inquire
              </a>
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#0B132B] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Portal Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
