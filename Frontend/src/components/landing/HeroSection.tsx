import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  Shield,
} from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#FFFBEB] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#856404] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
              <span>Victoria Island Campus • Dual-Track Institution</span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-[#0B132B] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              Principled Scholarship for{' '}
              <span className="italic text-[#9E7C14]">Global</span> Distinction.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Crestwood College combines the rigor of{' '}
              <strong className="font-semibold text-[#0B132B]">
                Cambridge International (IGCSE &amp; A-Levels)
              </strong>{' '}
              with the national{' '}
              <strong className="font-semibold text-[#0B132B]">
                WAEC / WASSCE
              </strong>{' '}
              track—supported by structured boarding in Lugard House and a unified
              digital academic registry.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#admissions"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B132B] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#131E3A]"
              >
                <span>Start Admission Inquiry</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
              </a>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B132B] shadow-xs transition hover:border-[#0B132B] hover:bg-slate-50"
              >
                <Shield className="h-4 w-4 text-[#9E7C14]" />
                <span>Access School Portal</span>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-serif text-2xl font-bold text-[#0B132B] sm:text-3xl">
                  98.4%
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  A*–B Distinction Index (CAIE &amp; WASSCE)
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#0B132B] sm:text-3xl">
                  1 : 12
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Faculty-to-Scholar Mentorship Ratio
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif text-2xl font-bold text-[#0B132B] sm:text-3xl">
                  28+ Years
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Academic &amp; Boarding Heritage
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-200 bg-[#0B132B] p-6 text-white shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                    Institutional Overview
                  </span>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-white">
                    Academic Registry &amp; Portals
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  2027/28 Active
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="rounded-xl border border-white/10 bg-[#131E3A] p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-[#D4AF37]/15 p-2 text-[#D4AF37]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-white">
                        Student &amp; Parent Portal
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Verified scholar dossiers, termly transcripts, subject
                        enrolment, and instant digital bursary receipts.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#131E3A] p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-[#D4AF37]/15 p-2 text-[#D4AF37]">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-white">
                        Faculty &amp; Proprietress Suite
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Continuous assessment mark sheets, form-tutor
                        oversight, and multi-stage result approval workflows.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#131E3A] p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-[#D4AF37]/15 p-2 text-[#D4AF37]">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-white">
                        Lugard Boarding &amp; Smart Campus
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Pastoral residential halls with RFID campus access and
                        24/7 sanatorium medical proxy support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-gradient-to-r from-[#D4AF37]/15 to-transparent px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-[#D4AF37]" />
                  <span className="text-xs font-medium text-slate-200">
                    WAEC Center #704921 • CAIE #NG044
                  </span>
                </div>
                <Link
                  to="/login"
                  className="text-xs font-semibold text-[#D4AF37] hover:underline"
                >
                  Sign In →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
