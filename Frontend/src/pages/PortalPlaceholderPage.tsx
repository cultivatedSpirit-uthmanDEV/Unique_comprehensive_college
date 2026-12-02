import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, LogOut, ShieldCheck } from 'lucide-react';
import { authService } from '../api/services/authService';
import { CrestwoodBrandMark } from '../components/common/CrestwoodBrandMark';

export function PortalPlaceholderPage() {
  const { role } = useParams<{ role: string }>();
  const navigate = useNavigate();
  const user = authService.getStoredUser();

  function handleLogout() {
    authService.logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 sm:p-10">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <CrestwoodBrandMark variant="dark" />
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="mt-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#FFFBEB] px-3 py-1 text-xs font-semibold text-[#856404] uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            Authenticated as {role || user?.role || 'USER'}
          </span>

          <h1 className="mt-4 font-serif text-3xl font-semibold text-[#0B132B]">
            Welcome, {user?.fullName || 'Crestwood Member'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Authentication succeeded ({user?.email || 'session active'}). The
            landing page and authentication bridge are live. Ready for Phase 2:
            implementing the full Figma Student Dossier (node 56-1261), Teacher
            Score Entry, and Admin Approval views.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B132B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#131E3A]"
            >
              <ArrowLeft className="h-4 w-4 text-[#D4AF37]" />
              <span>Return to Landing Page</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
