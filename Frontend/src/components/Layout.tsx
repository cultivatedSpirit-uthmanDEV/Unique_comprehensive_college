import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Mail, MapPin, Menu, Phone, User, X } from 'lucide-react';
import { CrestwoodLogo } from './CrestwoodLogo';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/news', label: 'News & Events' },
];

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFAF7] text-[#18284A]">
      <div className="bg-[#18284A] text-white/85 text-[11px] border-b border-white/10">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 font-medium tracking-wider uppercase text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542]" />
            WAEC &amp; NECO APPROVED &bull; EST. 1994
          </span>
          <span className="hidden sm:flex items-center gap-3 text-[11px] text-white/75">
            <span>Victoria Island, Lagos</span>
            <span className="text-[#C9A227]">&bull;</span>
            <Link to="/admissions" className="hover:text-[#F5C542] transition-colors">
              Admissions 2027/2028 Open
            </Link>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E5E7EB]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-6">
          <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <CrestwoodLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#18284A] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2.5px] after:bg-[#F5C542] after:rounded-full'
                      : 'text-[#18284A]/75 hover:text-[#18284A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <Link
              to="/portal-login"
              className="inline-flex items-center justify-center rounded-md bg-[#F5C542] hover:bg-[#E5B42E] text-[#18284A] font-semibold text-[13px] px-4 py-2 transition-colors shadow-xs"
            >
              Portal Login
            </Link>
            <Link
              to="/portal-login"
              aria-label="Account portal"
              className="w-9 h-9 rounded-full bg-[#18284A] hover:bg-[#22355E] text-white flex items-center justify-center transition-colors"
            >
              <User className="w-4 h-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-md text-[#18284A] hover:bg-[#EFECE6]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-[#E5E7EB] px-4 py-4 space-y-2">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-sm font-medium ${
                    isActive
                      ? 'bg-[#F5C542]/20 text-[#18284A] font-semibold'
                      : 'text-[#18284A]/80 hover:bg-[#FBFAF7]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 flex gap-2">
              <Link
                to="/portal-login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-md bg-[#F5C542] text-[#18284A] font-semibold text-sm py-2.5"
              >
                Portal Login
              </Link>
              <Link
                to="/apply"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-md bg-[#18284A] text-white font-semibold text-sm py-2.5"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[#18284A] text-white pt-14 pb-8">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <div className="font-serif text-[20px] font-semibold text-white">
                Crestwood Secondary
              </div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F5C542] mt-1">
                EXCELLENCE &amp; CHARACTER
              </div>
              <p className="text-xs leading-relaxed text-white/70 mt-4">
                A distinguished Nigerian educational community committed to scholarly rigor,
                leadership formation, and moral integrity since 1994.
              </p>
              <div className="inline-flex items-center gap-2 mt-5 rounded-full bg-white/8 border border-white/12 px-3 py-1.5 text-[10.5px] text-white/85">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542]" />
                WAEC &bull; NECO &bull; Cambridge International
              </div>
            </div>

            <div>
              <h3 className="font-serif text-[15px] font-semibold text-white mb-4">
                Campus &amp; Inquiries
              </h3>
              <ul className="space-y-3 text-xs text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
                  <span>12 Heritage Way, Victoria Island, Lagos, Nigeria</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#F5C542] shrink-0" />
                  <span>+234 1 234 5678</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#F5C542] shrink-0" />
                  <span>admissions@crestwood.edu.ng</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-[15px] font-semibold text-white mb-4">
                Academics
              </h3>
              <ul className="space-y-2.5 text-xs text-white/75">
                <li>
                  <Link to="/academics" className="hover:text-[#F5C542] transition-colors">
                    Junior Secondary
                  </Link>
                </li>
                <li>
                  <Link to="/academics" className="hover:text-[#F5C542] transition-colors">
                    Senior Secondary
                  </Link>
                </li>
                <li>
                  <Link to="/academics" className="hover:text-[#F5C542] transition-colors">
                    STEM Curriculum
                  </Link>
                </li>
                <li>
                  <Link to="/academics" className="hover:text-[#F5C542] transition-colors">
                    Arts &amp; Humanities
                  </Link>
                </li>
                <li>
                  <Link to="/academics" className="hover:text-[#F5C542] transition-colors">
                    Co-Curricular Life
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-[15px] font-semibold text-white mb-4">
                Portals &amp; Examination Boards
              </h3>
              <ul className="space-y-2.5 text-xs text-white/75 mb-5">
                <li>
                  <Link to="/portal-login" className="hover:text-[#F5C542] transition-colors">
                    Student Portal
                  </Link>
                </li>
                <li>
                  <Link to="/portal-login" className="hover:text-[#F5C542] transition-colors">
                    Staff Intranet
                  </Link>
                </li>
              </ul>
              <div className="flex flex-wrap gap-2">
                {['WAEC', 'NECO', 'CAMBRIDGE'].map((board) => (
                  <span
                    key={board}
                    className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/80"
                  >
                    {board}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/60">
            <p>&copy; 2027 Crestwood Secondary School. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/admissions" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/admissions" className="hover:text-white transition-colors">
                Terms of Admission
              </Link>
              <Link to="/about" className="hover:text-white transition-colors">
                Safeguarding
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
