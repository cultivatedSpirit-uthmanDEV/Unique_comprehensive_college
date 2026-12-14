import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartHandshake,
  Lock,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';

const stats = [
  {
    eyebrow: 'HERITAGE',
    value: '1994',
    label: 'Founded in Victoria Island, Lagos',
    accent: 'Over 3 Decades of Integrity',
    icon: Award,
  },
  {
    eyebrow: 'ENROLLMENT',
    value: '1,250+',
    label: 'Vibrant Scholars (JSS1 - SS3)',
    accent: 'Low 1:12 Teacher-Student Ratio',
    icon: Users,
  },
  {
    eyebrow: 'EXCELLENCE',
    value: '99.8%',
    label: 'WAEC & NECO Distinction Rate',
    accent: 'Consistent National Top 1%',
    icon: Trophy,
  },
  {
    eyebrow: 'CO-CURRICULAR',
    value: '32+',
    label: 'Active Student Clubs & Societies',
    accent: 'Debate, Robotics, Arts, Athletics',
    icon: Sparkles,
  },
];

const pillars = [
  {
    title: 'Moral Discipline & Character',
    description:
      'Mentorship anchored in timeless African values, impeccable integrity, and ethical leadership for the next generation of Nigerian and African transformative leaders.',
    footer: 'Ethical Mentorship Program',
    icon: HeartHandshake,
  },
  {
    title: 'STEM & Digital Innovation',
    description:
      'Modern science laboratories, computer coding studios, and practical WAEC/NECO lab certifications preparing pupils for AI, medicine, and industrial sciences.',
    footer: 'Robotics & Advanced Chemistry Labs',
    icon: FlaskConical,
  },
  {
    title: 'Global & National Pathways',
    description:
      'Proven track record preparing students for premier Nigerian universities (Unilag, Covenant, Ibadan) and top international tertiary institutions in the UK, US, and Canada.',
    footer: 'Dedicated University Guidance Desk',
    icon: Globe,
  },
];

const newsItems = [
  {
    date: '14 Oct 2027',
    tag: 'ADMISSIONS',
    title: '2027/2028 Entrance Examination Dates Announced for JSS1 Candidates',
    summary:
      'Prospective parents and guardians are invited to note the scheduled screening test dates, syllabus guidelines, and center logistics...',
    cta: 'Read Full Notification',
  },
  {
    date: '08 Oct 2027',
    tag: 'ATHLETICS',
    title: 'Annual Inter-House Athletics Championship Scheduled for November',
    summary:
      'The four collegiate houses—Niger, Benue, Olumo, and Zuma—will lock horns at the Crestwood Olympic Track in track, field, and...',
    cta: 'Schedule of Heats',
  },
  {
    date: '28 Sep 2027',
    tag: 'ACADEMIC PRIZE',
    title: 'Crestwood Students Clinch 1st Place in National Mathematics Olympiad',
    summary:
      'Our Senior Secondary Math team represented Lagos State and triumphed across 36 states, demonstrating exceptional quantitative...',
    cta: 'View Winners & Scores',
  },
];

const faqs = [
  {
    q: 'What is the age requirement for JSS1 entry?',
    a: 'Prospective JSS1 candidates must be at least 10 years old by September of the admitting academic year and must have completed Primary 6 with satisfactory academic records.',
  },
  {
    q: 'Does Crestwood accommodate boarding students?',
    a: 'Yes. Crestwood offers both full boarding in our supervised residential houses (Niger, Benue, Olumo, and Zuma) and day-scholar options with dedicated school bus routes across Lagos.',
  },
  {
    q: 'Which examinations do students sit for in Senior Secondary?',
    a: 'Senior Secondary students are prepared for WASSCE (WAEC), NECO SSCE, UTME/JAMB, and optional Cambridge IGCSE / SAT pathways for international university placements.',
  },
];

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      <section className="bg-[#18284A] text-white pt-10 pb-20 sm:pt-14 sm:pb-24">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white text-[#18284A] px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227]" />
              A BEACON OF SCHOLASTIC RIGOUR &bull; LAGOS, NIGERIA
            </span>

            <h1 className="font-serif text-4xl sm:text-[50px] font-semibold leading-[1.12] text-[#F5C542]">
              Where character is built alongside academic excellence
            </h1>

            <p className="text-[15px] leading-relaxed text-white/80 max-w-xl">
              At Crestwood Secondary School, our dual commitment fosters high moral upbringing
              and stellar scholastic distinction for learners across JSS1 through SS3. Located in
              Victoria Island, we cultivate principled scholars equipped for university triumphs
              worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/apply"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F5C542] hover:bg-[#E5B42E] text-[#18284A] font-semibold text-sm px-6 py-3 transition-colors shadow-sm"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/portal-login"
                className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-[#FBFAF7] text-[#18284A] font-semibold text-sm px-6 py-3 transition-colors"
              >
                <Lock className="w-4 h-4" />
                Portal Login
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#F5C542]" />
                WAEC &amp; NECO Accredited
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#F5C542]" />
                Full Boarding &amp; Day Options
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#F5C542]" />
                Cambridge IGCSE Pathways
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/4.6] bg-[#111D38]">
              <img
                src="/images/hero-students.jpg"
                alt="Crestwood Secondary School students in classroom uniform"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18284A]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
                  CAMPUS LIFE
                </span>
                <p className="font-serif text-lg font-medium leading-snug mt-0.5">
                  Shaping minds that are intellectually rigorous and morally incorruptible
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 bg-white text-[#18284A] rounded-xl p-3.5 shadow-xl border border-[#E5E7EB] absolute -bottom-5 -left-6 max-w-[235px]">
              <div className="w-10 h-10 rounded-lg bg-[#18284A] text-[#F5C542] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <div className="font-serif text-lg font-bold text-[#18284A]">100%</div>
                <div className="text-[11px] text-[#18284A]/70">
                  University Placement Track Record
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.eyebrow}
                className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#18284A]/65">
                    {stat.eyebrow}
                  </span>
                  <Icon className="w-4 h-4 text-[#C9A227]" />
                </div>
                <div className="font-serif text-3xl font-bold text-[#18284A] mt-2">
                  {stat.value}
                </div>
                <div className="text-xs text-[#18284A]/70 mt-1">{stat.label}</div>
                <div className="text-[11px] font-semibold text-[#C9A227] mt-3 pt-2.5 border-t border-[#E5E7EB]/70">
                  {stat.accent}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="rounded-2xl bg-[#18284A] text-white px-6 sm:px-10 py-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
          <div className="lg:col-span-7">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
              THE CRESTWOOD ETHOS
            </span>
            <h2 className="font-serif text-3xl sm:text-[34px] font-semibold leading-tight mt-2">
              Forming Balanced Nigerian Scholars for a Complex World
            </h2>
            <p className="text-sm text-white/75 leading-relaxed mt-3 max-w-xl">
              From rigorous preparation for Nigerian national exams to leadership development
              through community service, Crestwood maintains an unyielding balance of faith,
              intellect, and civic duty.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-white/8 border border-white/12 p-5">
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
                HEAD OF SCHOOL NOTE
              </div>
              <p className="font-serif italic text-sm text-white/90 leading-relaxed mt-2">
                &ldquo;We don&rsquo;t merely prepare boys and girls for tests; we prepare them for
                an honourable life.&rdquo;
              </p>
              <div className="text-xs text-white/65 mt-3">&mdash; Dr. A. Babatunde, F.N.I.M.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              OUR DISTINCT PILLARS
            </span>
            <h2 className="font-serif text-3xl sm:text-[36px] font-semibold text-[#18284A] mt-1">
              Why Choose Crestwood
            </h2>
            <p className="text-sm text-[#18284A]/70 mt-1.5 max-w-xl">
              A comprehensive secondary schooling experience engineered to unlock intellectual
              depth, moral tenacity, and 21st-century technological competence.
            </p>
          </div>
          <Link
            to="/academics"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A227] hover:text-[#3D2100] transition-colors shrink-0"
          >
            Discover our academic blueprint
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-xl border border-[#E5E7EB] p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#EFECE6] text-[#18284A] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#18284A]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#18284A]/70 mt-3">
                    {pillar.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#18284A] mt-6 pt-4 border-t border-[#E5E7EB]/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542]" />
                  {pillar.footer}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              LIFE AT CRESTWOOD
            </span>
            <h2 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#18284A] mt-1">
              A Purpose-Built Learning Sanctuary
            </h2>
          </div>
          <p className="text-xs text-[#18284A]/65">
            Located in serene Victoria Island with 24/7 security and pastoral care
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] group">
            <img
              src="/images/IMG-20261102-WA0039.jpg"
              alt="Crestwood students on STEM field excursion"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18284A]/85 via-[#18284A]/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
                STEM Facilities
              </span>
              <h3 className="font-serif text-xl font-semibold mt-0.5">
                Specialized WAEC &amp; Cambridge Physics, Chemistry &amp; Biology Suites
              </h3>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] group">
            <img
              src="/images/IMG-20261102-WA0033.jpg"
              alt="Crestwood students in uniform"
              className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18284A]/85 via-[#18284A]/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
                Creative Expression
              </span>
              <h3 className="font-serif text-xl font-semibold mt-0.5">
                Performing Arts &amp; Cultural Heritage Center
              </h3>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              SCHOOL BULLETIN
            </span>
            <h2 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#18284A] mt-1">
              Latest News &amp; Announcements
            </h2>
          </div>
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18284A] hover:text-[#C9A227] transition-colors"
          >
            View All News &amp; Events
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((item) => (
            <article
              key={item.title}
              className="bg-white rounded-xl border border-[#E5E7EB] p-6 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-[10.5px] mb-3">
                  <span className="rounded bg-[#EFECE6] px-2 py-1 font-medium text-[#18284A]">
                    {item.date}
                  </span>
                  <span className="font-semibold uppercase tracking-[0.12em] text-[#C9A227]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-semibold leading-snug text-[#18284A]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#18284A]/70 mt-2.5">{item.summary}</p>
              </div>
              <Link
                to="/news"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C9A227] hover:text-[#3D2100] mt-5 pt-4 border-t border-[#E5E7EB]/70"
              >
                {item.cta}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#EFECE6]/60 py-14">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              PARENT ESSENTIALS
            </span>
            <h2 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#18284A] mt-1">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-[#18284A]/70 mt-1.5">
              Everything you need to know about joining our scholarly family.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-serif text-[16px] font-medium text-[#18284A] hover:bg-[#FBFAF7] transition-colors"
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
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
