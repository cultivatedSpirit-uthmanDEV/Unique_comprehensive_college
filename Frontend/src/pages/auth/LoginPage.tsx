import { FormEvent, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Loader2,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { authService } from '../../api/services/authService';
import { CrestwoodBrandMark } from '../../components/common/CrestwoodBrandMark';
import { UserRole } from '../../types/auth.types';

const ROLE_OPTIONS: {
  role: UserRole;
  label: string;
  hint: string;
  sampleId: string;
}[] = [
  {
    role: 'STUDENT',
    label: 'Student',
    hint: 'Scholar Dossier, Results & Bursary',
    sampleId: 't.adeleke@crestwood.sch.ng',
  },
  {
    role: 'TEACHER',
    label: 'Staff / Teacher',
    hint: 'Assigned Classes & Score Entry',
    sampleId: 'c.okonkwo@crestwood.sch.ng',
  },
  {
    role: 'ADMIN',
    label: 'Proprietress / Admin',
    hint: 'Executive Registry & Approvals',
    sampleId: 'proprietress@crestwood.sch.ng',
  },
];

export function LoginPage() {
  const [searchParams] = useSearchParams();
  const initialRoleParam = searchParams.get('role') as UserRole | null;
  const validInitialRole: UserRole =
    initialRoleParam && ['STUDENT', 'TEACHER', 'ADMIN'].includes(initialRoleParam)
      ? initialRoleParam
      : 'STUDENT';

  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<UserRole>(validInitialRole);
  const [identifier, setIdentifier] = useState(
    ROLE_OPTIONS.find((r) => r.role === validInitialRole)?.sampleId || ''
  );
  const [password, setPassword] = useState('••••••••••••');
  const [mode, setMode] = useState<'login' | 'forgot'>('login');
  const [resetEmail, setResetEmail] = useState('');
  const [resetNotice, setResetNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleRoleChange(role: UserRole) {
    setSelectedRole(role);
    const match = ROLE_OPTIONS.find((r) => r.role === role);
    if (match) setIdentifier(match.sampleId);
    setError(null);
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!identifier.trim() || !password.trim()) {
      setError('Please enter your institutional email/ID and password.');
      return;
    }

    setLoading(true);
    try {
      const result = await authService.login({
        identifier,
        password,
        role: selectedRole,
      });
      navigate(`/portal/${result.user.role.toLowerCase()}`);
    } catch {
      setError('Authentication failed. Verify credentials or backend connection.');
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setResetNotice(null);
    if (!resetEmail.trim()) {
      setError('Enter your registered institutional email.');
      return;
    }

    setLoading(true);
    try {
      const res = await authService.requestPasswordReset(resetEmail);
      setResetNotice(res.message);
    } catch {
      setError('Unable to dispatch password reset instructions right now.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] lg:grid lg:grid-cols-12">
      <div className="hidden flex-col justify-between bg-[#0B132B] p-10 text-white lg:col-span-5 lg:flex">
        <div>
          <Link to="/" className="inline-block">
            <CrestwoodBrandMark variant="light" />
          </Link>
          <div className="mt-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#131E3A] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#D4AF37] uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Unified Registry Access</span>
            </span>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white">
              Crestwood Academic &amp; Registry Portal
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              Single sign-on gateway for verified scholars, teaching faculty, and
              the Proprietress administration at Victoria Island Campus.
            </p>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-white/10 bg-[#131E3A] p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#D4AF37] uppercase">
            <UserCheck className="h-4 w-4" />
            <span>Environment Mode</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            Frontend runs seamlessly in mock preview mode (
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#D4AF37]">
              VITE_USE_MOCK=true
            </code>
            ) and connects directly to your backend REST API when toggled to{' '}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">
              false
            </code>
            .
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:col-span-7 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-[#0B132B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Crestwood Website</span>
          </Link>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {mode === 'login' ? (
              <>
                <h2 className="font-serif text-2xl font-semibold text-[#0B132B]">
                  Sign in to your portal
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Select your institutional role to continue.
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {ROLE_OPTIONS.map((opt) => {
                    const active = selectedRole === opt.role;
                    return (
                      <button
                        key={opt.role}
                        type="button"
                        onClick={() => handleRoleChange(opt.role)}
                        className={`rounded-xl border px-3 py-2.5 text-left transition ${
                          active
                            ? 'border-[#0B132B] bg-[#0B132B] text-white'
                            : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="block text-xs font-bold">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[11px] font-medium text-slate-500">
                  Portal scope:{' '}
                  <span className="text-[#0B132B]">
                    {ROLE_OPTIONS.find((r) => r.role === selectedRole)?.hint}
                  </span>
                </p>

                {error && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="identifier"
                      className="block text-xs font-semibold text-[#0B132B]"
                    >
                      Institutional Email or Matriculation ID
                    </label>
                    <input
                      id="identifier"
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="password"
                        className="block text-xs font-semibold text-[#0B132B]"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setError(null);
                        }}
                        className="text-xs font-semibold text-[#9E7C14] hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B132B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#131E3A] disabled:opacity-70"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#D4AF37]" />
                    ) : (
                      <Lock className="h-4 w-4 text-[#D4AF37]" />
                    )}
                    <span>Sign In to {selectedRole.toLowerCase()} Portal</span>
                  </button>
                </form>
              </>
            ) : (
              <>
                <h2 className="font-serif text-2xl font-semibold text-[#0B132B]">
                  Reset Portal Password
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your Crestwood email to receive recovery instructions.
                </p>

                {error && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {resetNotice && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{resetNotice}</span>
                  </div>
                )}

                <form onSubmit={handleForgotPassword} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="resetEmail"
                      className="block text-xs font-semibold text-[#0B132B]"
                    >
                      Registered Email
                    </label>
                    <input
                      id="resetEmail"
                      type="email"
                      placeholder="name@crestwood.sch.ng"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B132B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#131E3A]"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#D4AF37]" />
                    ) : (
                      <KeyRound className="h-4 w-4 text-[#D4AF37]" />
                    )}
                    <span>Send Recovery Link</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError(null);
                      setResetNotice(null);
                    }}
                    className="w-full text-center text-xs font-semibold text-slate-500 hover:text-[#0B132B]"
                  >
                    Return to Sign In
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
