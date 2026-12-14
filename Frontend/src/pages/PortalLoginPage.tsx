import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Lock, Shield, Users } from 'lucide-react';
import { CrestwoodLogo } from '../components/CrestwoodLogo';

type Role = 'student' | 'teacher' | 'principal';

const roles: { id: Role; label: string; hint: string; icon: typeof GraduationCap }[] = [
  { id: 'student', label: 'Student Portal', hint: 'JSS1 – SS3 Scholars', icon: GraduationCap },
  { id: 'teacher', label: 'Staff / Teacher', hint: 'Faculty & Marksheets', icon: Users },
  { id: 'principal', label: 'Principal / Admin', hint: 'Executive Governance', icon: Shield },
];

export function PortalLoginPage() {
  const [role, setRole] = useState<Role>('student');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setNotice(true);
  }

  return (
    <div className="bg-[#FBFAF7] py-14 px-4 sm:px-6">
      <div className="max-w-[920px] mx-auto bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-md grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 bg-[#18284A] text-white p-8 flex flex-col justify-between">
          <div>
            <CrestwoodLogo variant="dark" />
            <h1 className="font-serif text-3xl font-semibold text-[#F5C542] mt-8 leading-snug">
              Crestwood Academic Intranet
            </h1>
            <p className="text-xs text-white/75 leading-relaxed mt-3">
              Unified sign-in for scholars, faculty, and school administration. Access termly
              results, bursary statements, attendance logs, and academic records.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/15 text-[11px] text-white/70 space-y-1.5">
            <div className="font-semibold text-[#F5C542]">Need Admissions Access?</div>
            <Link to="/apply" className="inline-flex items-center gap-1 hover:text-white">
              Start a new candidate application
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        <div className="md:col-span-7 p-8 sm:p-10">
          <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
            AUTHENTICATION
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#18284A] mt-1">
            Sign in to your Portal
          </h2>

          <div className="grid grid-cols-3 gap-2.5 mt-6">
            {roles.map((r) => {
              const Icon = r.icon;
              const selected = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setRole(r.id);
                    setNotice(false);
                  }}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    selected
                      ? 'bg-[#18284A] text-white border-[#18284A]'
                      : 'bg-[#FBFAF7] text-[#18284A] border-[#E5E7EB] hover:bg-[#EFECE6]'
                  }`}
                >
                  <Icon className={`w-4 h-4 mb-1.5 ${selected ? 'text-[#F5C542]' : 'text-[#C9A227]'}`} />
                  <div className="text-[11.5px] font-semibold leading-tight">{r.label}</div>
                  <div
                    className={`text-[10px] mt-0.5 ${
                      selected ? 'text-white/70' : 'text-[#18284A]/60'
                    }`}
                  >
                    {r.hint}
                  </div>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#18284A] mb-1.5">
                {role === 'student' ? 'Admission Number / Student Email' : 'Staff ID / School Email'}
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={
                  role === 'student' ? 'e.g. CWS/2027/0142' : 'e.g. faculty@crestwood.edu.ng'
                }
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#18284A] mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
              />
            </div>

            {notice && (
              <div className="rounded-xl bg-[#EFECE6] border border-[#C9A227]/40 p-3.5 text-xs text-[#18284A]">
                Portal dashboards (Student, Teacher, Principal) are next in our build queue and
                will connect here once we inspect Rows 2–4.
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#F5C542] hover:bg-[#E5B42E] text-[#18284A] font-semibold text-sm py-3 inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Lock className="w-4 h-4" />
              Sign In to {roles.find((r) => r.id === role)?.label}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
