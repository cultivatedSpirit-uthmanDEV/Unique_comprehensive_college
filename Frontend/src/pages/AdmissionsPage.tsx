import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  GraduationCap,
  HeartPulse,
  Users,
} from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';

const steps = [
  {
    num: '1',
    title: 'Online Inquiry & Application',
    body: 'Submit student details through our portal and obtain the official digital admission packet, syllabus guidelines, and diagnostic brief.',
    footer: 'Commence digital dossier',
    dark: false,
  },
  {
    num: '2',
    title: 'Entrance Assessment',
    body: 'Diagnostic evaluations covering Mathematics, English Language, and General Cognitive Aptitude, scheduled at our Lagos campus or supervised remotely.',
    footer: 'Standardized examination',
    dark: false,
  },
  {
    num: '3',
    title: 'Parent & Student Interview',
    body: 'A cordial colloquium with the Principal and pastoral care council to deliberate student aspirations, boarding readiness, and shared values.',
    footer: 'Personal dialogue',
    dark: false,
  },
  {
    num: '4',
    title: 'Offer & Enrolment',
    body: 'Receive your formal letter of acceptance, finalize tuition protocol, and receive house placement details before resumption.',
    footer: 'Official matriculation',
    dark: true,
  },
];

const checklist = [
  {
    title: 'Application Form & Photos',
    body: 'Completed digital form submission along with 2 recent passport-sized photographs on white background.',
    icon: FileText,
  },
  {
    title: 'Birth Certificate',
    body: 'Certified birth certificate issued by the National Population Commission (NPC) or legal declaration of age.',
    icon: Award,
  },
  {
    title: 'Academic Records',
    body: 'Official academic testimonials and certified report cards for the last two consecutive terms (or FSLC for JSS1).',
    icon: GraduationCap,
  },
  {
    title: 'Medical Fitness',
    body: 'Comprehensive health & immunization clearance issued by an accredited healthcare provider or medical facility.',
    icon: HeartPulse,
  },
];

const admissionsFaqs = [
  {
    q: 'Are transfers into JSS2 or SS1 accepted?',
    a: 'Yes. Mid-stream transfers into JSS2 and SS1 are considered based on available seat capacity, certified transcripts from the previous school, and successful completion of our entrance assessment.',
  },
  {
    q: 'What scholarships or bursaries are offered?',
    a: 'Crestwood awards merit-based Academic Distinction Scholarships and partial bursaries to top scorers in the annual entrance examination.',
  },
];

export function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      <section className="bg-[#18284A] text-white pt-12 pb-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white text-[#18284A] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
                ADMISSIONS OPEN &bull; 2027/2028 SESSION
              </span>
              <h1 className="font-serif text-4xl sm:text-[48px] font-semibold leading-tight text-[#F5C542]">
                Admissions
              </h1>
              <p className="text-sm text-white/80 leading-relaxed">
                Join a community dedicated to academic rigor and strong moral values. We welcome
                prospective learners poised to explore intellectual discovery, leadership
                formation, and collegiate distinction.
              </p>
            </div>

            <div className="rounded-xl bg-white text-[#18284A] px-5 py-4 flex items-center gap-3.5 shadow-lg shrink-0">
              <div className="w-10 h-10 rounded-lg bg-[#18284A] text-[#F5C542] flex items-center justify-center">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  ASSESSMENT COHORT
                </div>
                <div className="font-serif text-lg font-bold text-[#18284A]">
                  March &amp; May 2027
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              CLEAR &bull; STRUCTURED &bull; CANDID
            </span>
            <h2 className="font-serif text-3xl sm:text-[36px] font-semibold text-[#18284A] mt-1">
              The 4-Step Enrolment Pathway
            </h2>
          </div>
          <p className="text-xs text-[#18284A]/70 max-w-sm">
            Designed to ensure complete pedagogical synergy between family, learner, and our
            institution before matriculation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.num}
              className={`rounded-2xl p-6 flex flex-col justify-between ${
                step.dark
                  ? 'bg-[#18284A] text-white shadow-md'
                  : 'bg-white border border-[#E5E7EB] text-[#18284A] shadow-xs'
              }`}
            >
              <div>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-5 ${
                    step.dark ? 'bg-[#F5C542] text-[#18284A]' : 'bg-[#F5C542]/20 text-[#8A6D1C]'
                  }`}
                >
                  {step.num}
                </div>
                <h3 className="font-serif text-lg font-semibold leading-snug">{step.title}</h3>
                <p
                  className={`text-xs leading-relaxed mt-2.5 ${
                    step.dark ? 'text-white/75' : 'text-[#18284A]/70'
                  }`}
                >
                  {step.body}
                </p>
              </div>
              <div
                className={`mt-6 pt-4 border-t text-[11px] font-semibold flex items-center justify-between ${
                  step.dark
                    ? 'border-white/15 text-[#F5C542]'
                    : 'border-[#E5E7EB] text-[#C9A227]'
                }`}
              >
                {step.num === '1' ? (
                  <Link to="/apply" className="inline-flex items-center gap-1.5 hover:underline">
                    {step.footer}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <span>{step.footer}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E7EB] p-7 sm:p-8 shadow-xs">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  MANDATORY DOCUMENTATION
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18284A] mt-1">
                  Checklist for Applicants
                </h2>
              </div>
              <CheckCircle2 className="w-5 h-5 text-[#C9A227] shrink-0 mt-1" />
            </div>
            <p className="text-xs text-[#18284A]/70 mt-2 mb-6">
              Please guarantee certified copies of the following items are scanned and accessible
              before undertaking the diagnostic entrance stage:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {checklist.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl bg-[#FBFAF7] border border-[#E5E7EB] p-4"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-7 h-7 rounded-md bg-[#F5C542]/20 text-[#8A6D1C] flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="font-serif text-sm font-semibold text-[#18284A]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-[#18284A]/70">{item.body}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-[11px] text-[#18284A]/65">
                International curricula transfers require transcript equivalence validation.
              </span>
              <Link
                to="/apply"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A227] hover:text-[#3D2100]"
              >
                Start Digital Application
                <Download className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3.6] border border-[#E5E7EB]">
              <img
                src="/images/IMG-20261102-WA0036.jpg"
                alt="Crestwood Victoria Island Campus walkway"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18284A]/90 via-[#18284A]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
                  VICTORIA ISLAND CAMPUS
                </span>
                <h3 className="font-serif text-xl font-semibold mt-0.5">
                  An Environment Designed for Purpose
                </h3>
                <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                  From smart laboratories to curated archives, Crestwood builds confidence through
                  disciplined exploration.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#18284A] text-white p-6 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
                  STUDENT TO FACULTY RATIO
                </div>
                <div className="font-serif text-3xl font-bold mt-1">10:1</div>
                <div className="text-xs text-white/75 mt-1">
                  Individualized guidance and pastoral mentorship
                </div>
              </div>
              <Users className="w-7 h-7 text-[#F5C542]" />
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="ADMISSIONS SECRETARIAT"
        title="Begin Your Child's Crestwood Journey"
        primaryLabel="Start your Admission Process"
      />

      <section className="max-w-[780px] mx-auto px-4 sm:px-6 py-12">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18284A] text-center mb-6">
          Admissions Guidance
        </h2>
        <div className="space-y-3">
          {admissionsFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-serif text-[16px] font-medium text-[#18284A]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C9A227] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs leading-relaxed text-[#18284A]/75 border-t border-[#E5E7EB]/60 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
