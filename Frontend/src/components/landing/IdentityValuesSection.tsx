import { Compass, Fingerprint, Globe2, Medal, Quote, Sparkles } from 'lucide-react';
import { MOCK_LEADERSHIP } from '../../mocks/publicMocks';

const CORE_VALUES = [
  {
    icon: Compass,
    title: 'Dual-Track Academic Rigor',
    description:
      'Seamless preparation for both Cambridge International (IGCSE / A-Levels) and Nigerian WAEC / WASSCE examinations under one roof.',
  },
  {
    icon: Medal,
    title: 'Character & Pastoral Care',
    description:
      'Dedicated Form Tutors and Boarding Housemasters mentor scholars academically and ethically within small 12-student advisory cohorts.',
  },
  {
    icon: Fingerprint,
    title: 'Biometric & Digital Registry',
    description:
      'Verified scholar dossiers, RFID campus passes, encrypted academic transcripts, and transparent NDPR-compliant parent reporting.',
  },
  {
    icon: Globe2,
    title: 'Global University Placement',
    description:
      'Structured SAT, IELTS, Oxbridge, and Russell Group admissions counseling guiding Sixth Form scholars to top global institutions.',
  },
];

const ACHIEVEMENTS = [
  { metric: '100%', label: 'University Matriculation Rate (2023–2026)' },
  { metric: '42', label: 'Cambridge Top-in-Country Awards' },
  { metric: '4.88', label: 'Top Cohort Distinction CGPA Scale (5.0)' },
  { metric: '100%', label: 'Sanatorium & Boarding Compliance' },
];

export function IdentityValuesSection() {
  return (
    <section id="identity" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold tracking-wider text-[#9E7C14] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Identity, Heritage &amp; Leadership</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#0B132B] sm:text-4xl">
            Built on Heritage. Driven by Measurable Excellence.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Founded in 1998 on Victoria Island, Lagos, Crestwood College pairs
            time-tested boarding discipline with modern educational analytics and
            accountable institutional leadership.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition hover:border-[#D4AF37]/60 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B132B] text-[#D4AF37] transition group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-sans text-base font-bold text-[#0B132B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-slate-200 bg-[#0B132B] px-6 py-8 text-white sm:px-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-[#D4AF37] pl-4">
                <p className="font-serif text-3xl font-bold text-[#D4AF37]">
                  {stat.metric}
                </p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold tracking-wider text-[#9E7C14] uppercase">
                Academic &amp; Pastoral Leadership
              </span>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0B132B]">
                Stewards of the Crestwood Standard
              </h3>
            </div>
            <p className="text-xs font-medium text-slate-500">
              Governed by the Crestwood Board of Academic Examiners &amp; Registry
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {MOCK_LEADERSHIP.map((leader) => (
              <article
                key={leader.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[#D4AF37]/40 bg-[#FFFBEB] px-2.5 py-0.5 text-[11px] font-semibold text-[#856404]">
                      {leader.tenure}
                    </span>
                    <Quote className="h-4 w-4 text-[#D4AF37]" />
                  </div>
                  <p className="mt-4 text-sm italic leading-relaxed text-slate-700">
                    “{leader.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <h4 className="font-serif text-base font-semibold text-[#0B132B]">
                    {leader.name}
                  </h4>
                  <p className="mt-0.5 text-xs font-semibold text-[#9E7C14]">
                    {leader.role}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {leader.credentials}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
