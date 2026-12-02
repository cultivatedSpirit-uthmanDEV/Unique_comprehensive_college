import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CrestwoodBrandMark } from '../common/CrestwoodBrandMark';

export function Footer() {
  return (
    <footer className="bg-[#0B132B] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <CrestwoodBrandMark variant="light" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              An accredited Victoria Island secondary college uniting Nigerian
              WASSCE excellence with Cambridge International A-Levels, structured
              boarding, and digital academic governance.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#131E3A] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#D4AF37] uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>NDPR Data Privacy Compliant</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-bold tracking-wider text-white uppercase">
              Digital Portals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/login?role=STUDENT" className="hover:text-[#D4AF37]">
                  Student &amp; Parent Portal
                </Link>
              </li>
              <li>
                <Link to="/login?role=TEACHER" className="hover:text-[#D4AF37]">
                  Staff &amp; Faculty Portal
                </Link>
              </li>
              <li>
                <Link to="/login?role=ADMIN" className="hover:text-[#D4AF37]">
                  Proprietress &amp; Admin Desk
                </Link>
              </li>
              <li>
                <a href="#admissions" className="hover:text-[#D4AF37]">
                  2027/2028 Admissions Hub
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-bold tracking-wider text-white uppercase">
              Victoria Island Campus &amp; Registry
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>
                  14 Crestwood Way, Victoria Island, Lagos State, Nigeria.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>+234 (0) 803 456 7890</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>registry@crestwood.sch.ng</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Crestwood Board of Academic Examiners &amp;
            Registry. All rights reserved.
          </p>
          <p>WAEC Center #704921 • CAIE Center #NG044</p>
        </div>
      </div>
    </footer>
  );
}
