import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  FlaskConical,
  Mic,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CtaBanner } from '../components/CtaBanner';

const clubs = [
  {
    badge: 'STEM & INNOVATION',
    title: 'JETS Club',
    subtitle: 'Junior Engineers, Technicians & Scientists',
    body: 'Hands-on robotics, state and national science fair competitions, renewable solar experiments, and computer architecture prototypes.',
    schedule: 'Thursdays • 3:30 PM',
    image: '/images/IMG-20261102-WA0026.jpg',
  },
  {
    badge: 'ORATORY & LOGIC',
    title: 'Literary & Debating Society',
    subtitle: 'National Parliamentary Champions',
    body: 'Championship-winning parliamentary debate squad, Model United Nations simulations, and Oxford-style public speaking workshops.',
    schedule: 'Tuesdays • 4:00 PM',
    image: '/images/IMG-20261102-WA0033.jpg',
  },
  {
    badge: 'JOURNALISM & PRINT',
    title: 'Press & Media Club',
    subtitle: 'Editorial Board & Broadcasting',
    body: 'Produces the acclaimed termly print publication The Crestwood Chronicle, photojournalism archives, and campus radio broadcasts.',
    schedule: 'Wednesdays • 3:45 PM',
    image: '/images/IMG-20261102-WA0028.jpg',
  },
  {
    badge: 'HOUSE SYSTEM',
    title: 'Inter-House Athletics',
    subtitle: 'Red, Blue, Green & Yellow Houses',
    body: 'Fierce yet fraternal competition spanning football, basketball, Olympic track & field, and swimming tournaments throughout the year.',
    schedule: 'Fridays • 2:30 PM',
    image: '/images/IMG-20261102-WA0043.jpg',
  },
];

const faculties = [
  {
    code: 'FACULTY 01',
    title: 'Science Department',
    body: 'Dedicated to empirical investigation, mathematical rigor, and engineering mindsets.',
    subjects: [
      'Physics',
      'Chemistry',
      'Biology',
      'Further Mathematics',
      'Technical Drawing',
      'Agricultural Science',
      'Computer Studies',
    ],
    badge: 'STEM Certified',
  },
  {
    code: 'FACULTY 02',
    title: 'Arts & Humanities',
    body: 'Cultivating eloquent communication, historical awareness, and civic jurisprudence.',
    subjects: [
      'Literature-in-English',
      'Government',
      'History & Diplomatic Studies',
      'Christian / Islamic Religious Studies',
      'Visual & Creative Arts',
      'French Language',
    ],
    badge: 'Oratory & Culture',
  },
  {
    code: 'FACULTY 03',
    title: 'Commercial & Enterprise',
    body: 'Preparing future economists, chartered accountants, and ethical business founders.',
    subjects: [
      'Financial Accounting',
      'Economics',
      'Commerce',
      'Business Studies',
      'Office Practice',
      'Data Processing',
    ],
    badge: 'Enterprise Track',
  },
];

const calendarTerms = [
  {
    num: '01',
    title: 'First Term (Autumn Session)',
    sub: 'Resumption, Orientation & Mid-Term Assessments',
    dates: 'September – December',
    weeks: '14 Instructional Weeks',
  },
  {
    num: '02',
    title: 'Second Term (Lent Session)',
    sub: 'Inter-House Sports & Mock WAEC/BECE Trials',
    dates: 'January – April',
    weeks: '13 Instructional Weeks',
  },
  {
    num: '03',
    title: 'Third Term (Trinity Session)',
    sub: 'WASSCE / NECO Exams & Speech and Prize Giving Day',
    dates: 'April – July',
    weeks: '12 Instructional Weeks',
  },
];

export function AcademicsPage() {
  return (
    <div>
      <section className="bg-[#18284A] text-white pt-10 pb-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-[11px] text-white/60 mb-4">
            Home / <span className="text-[#F5C542]">Academic Excellence</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
                &bull; NATIONAL &amp; GLOBAL BENCHMARK
              </span>
              <h1 className="font-serif text-4xl sm:text-[48px] font-semibold leading-[1.12]">
                Academics at <span className="italic text-[#F5C542]">Crestwood</span>
              </h1>
              <p className="text-sm text-white/80 leading-relaxed max-w-xl">
                A rigorous Nigerian national curriculum enriched with contemporary global inquiry
                for JSS1 through SS3. We foster analytical discipline, moral poise, and exceptional
                scholarly prowess.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl bg-white/8 border border-white/12 p-5 flex items-center justify-between">
                <div>
                  <div className="font-serif text-3xl font-bold text-[#F5C542]">100%</div>
                  <div className="text-xs text-white/75 mt-0.5">
                    WAEC &amp; NECO Credit Pass Rate
                  </div>
                </div>
                <Award className="w-6 h-6 text-[#F5C542]" />
              </div>

              <div className="rounded-xl bg-white/8 border border-white/12 p-5 flex items-center justify-between">
                <div>
                  <div className="font-serif text-3xl font-bold text-white">6:1</div>
                  <div className="text-xs text-white/75 mt-0.5">
                    Pupil to Faculty Ratio in SS3
                  </div>
                </div>
                <Users className="w-6 h-6 text-white/75" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              CURRICULUM FRAMEWORK
            </span>
            <h2 className="font-serif text-3xl sm:text-[36px] font-semibold text-[#18284A] mt-1">
              Two Distinct Stages of Intellectual Mastery
            </h2>
          </div>
          <p className="text-xs text-[#18284A]/70 max-w-sm">
            Designed strictly in conformity with the Nigerian National Educational Research and
            Development Council (NERDC) directives, augmented with Cambridge IGCSE competencies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] border-l-4 border-l-[#F5C542] p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#18284A]">
                  GRADES 7 – 9
                </span>
                <span className="font-serif text-3xl font-bold text-[#EFECE6]">01</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#18284A] mt-4">
                Junior Secondary
              </h3>
              <div className="text-xs font-semibold text-[#C9A227] mt-0.5">
                JSS1 – JSS3 &bull; BECE Pathway
              </div>
              <p className="text-xs leading-relaxed text-[#18284A]/75 mt-3">
                A comprehensive foundational 3-year cycle emphasizing Basic Science, Mathematics,
                English Studies, Civic Education, Basic Technology, and cultural arts. Engineered to
                ignite broad curiosity, algorithmic thinking, and bilingual expression.
              </p>

              <div className="mt-5 rounded-xl bg-[#FBFAF7] border border-[#E5E7EB] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#18284A]">
                  <BookOpen className="w-4 h-4 text-[#C9A227]" />
                  Terminal Examination
                </div>
                <p className="text-[11.5px] text-[#18284A]/70 mt-1 leading-relaxed">
                  Prepares candidates for the prestigious Basic Education Certificate Examination
                  (BECE) conducted both by NECO and the Lagos State Examinations Board.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-5 text-xs text-[#18284A]/80">
                {[
                  'English & Phonics',
                  'Basic Science & Tech',
                  'Foundational Math',
                  'French & Indigenous Lgs.',
                ].map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227] shrink-0" />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-medium text-[#18284A]/70 mt-6 pt-4 border-t border-[#E5E7EB]">
              <span>Continuous Assessment: 40% &bull; Terminal Exam: 60%</span>
              <ArrowRight className="w-4 h-4 text-[#C9A227]" />
            </div>
          </div>

          <div className="bg-[#18284A] text-white rounded-2xl p-8 flex flex-col justify-between shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F5C542]">
                  GRADES 10 – 12
                </span>
                <span className="font-serif text-3xl font-bold text-white/15">02</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-white mt-4">
                Senior Secondary
              </h3>
              <div className="text-xs font-semibold text-[#F5C542] mt-0.5">
                SS1 – SS3 &bull; WASSCE &amp; NECO Pathway
              </div>
              <p className="text-xs leading-relaxed text-white/75 mt-3">
                An intensive 3-year departmental specialization program. Students transition into
                rigorous academic cohorts tailored to STEM, Commercial disciplines, or Humanities,
                reinforced by targeted university matriculation coaching.
              </p>

              <div className="mt-5 rounded-xl bg-white/8 border border-white/12 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C542]">
                  <Award className="w-4 h-4" />
                  External Accreditations
                </div>
                <p className="text-[11.5px] text-white/75 mt-1 leading-relaxed">
                  Leads directly to the West African Senior School Certificate Examination (WASSCE),
                  NECO SSCE, and optional Cambridge A-Levels / SAT preparation.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-5 text-xs text-white/85">
                {[
                  'Departmental Majors',
                  'Advanced Lab Practicals',
                  'JAMB / UTME Bootcamps',
                  'Global University Advisory',
                ].map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F5C542] shrink-0" />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-medium text-white/70 mt-6 pt-4 border-t border-white/15">
              <span>Subject Cap: 8 to 9 Core &amp; Elective Courses</span>
              <ArrowRight className="w-4 h-4 text-[#F5C542]" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-[#E5E7EB] shadow-sm">
              <img
                src="/images/IMG-20261102-WA0038.jpg"
                alt="Turing Science Complex laboratory workspace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 shadow-lg sm:absolute sm:-bottom-5 sm:right-5 max-w-[270px] mt-3 sm:mt-0">
              <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                FACILITY HIGHLIGHT
              </div>
              <div className="font-serif text-base font-bold text-[#18284A] mt-0.5">
                Turing Science Complex
              </div>
              <p className="text-[11px] text-[#18284A]/70 mt-1">
                Purpose-built laboratories for Physics, Chemistry, and Advanced Robotics.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              THE CRESTWOOD METHOD
            </span>
            <h2 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#18284A] leading-tight">
              Where Academic Precision Meets Creative Reasoning
            </h2>
            <p className="text-sm leading-relaxed text-[#18284A]/75">
              We reject rote memorization. Classrooms operate on the Harkness discussion method
              combined with rigorous computational exercises, training students to debate ideas
              civilly and solve unstructured problems.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#EFECE6] text-[#18284A] flex items-center justify-center shrink-0">
                  <FlaskConical className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-serif text-sm font-semibold text-[#18284A]">
                    Laboratory-First Inquiry
                  </div>
                  <p className="text-xs text-[#18284A]/70 mt-0.5">
                    Students conduct weekly practicals before theoretical proofs are delivered in
                    lecture format.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#EFECE6] text-[#18284A] flex items-center justify-center shrink-0">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-serif text-sm font-semibold text-[#18284A]">
                    Rhetoric &amp; Public Voice
                  </div>
                  <p className="text-xs text-[#18284A]/70 mt-0.5">
                    Compulsory oral presentations across all departments cultivate unshakeable
                    leadership poise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EFECE6]/60 py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              ACADEMIC DEPARTMENTS
            </span>
            <h2 className="font-serif text-3xl sm:text-[36px] font-semibold text-[#18284A] mt-1">
              Specialised Subject Faculties
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {faculties.map((f) => (
              <div
                key={f.code}
                className="bg-white rounded-2xl border border-[#E5E7EB] p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                    {f.code}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#18284A] mt-1">
                    {f.title}
                  </h3>
                  <p className="text-xs text-[#18284A]/70 mt-2">{f.body}</p>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB]">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#18284A]/55 mb-2.5">
                      CURRICULUM OFFERINGS
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#18284A]/85">
                      {f.subjects.map((subj) => (
                        <li key={subj} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
                          {subj}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-6 pt-3 border-t border-[#E5E7EB] text-[11px] font-semibold text-[#18284A]">
                  {f.badge}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-16">
        <div className="mb-8">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
            CHARACTER IN ACTION
          </span>
          <h2 className="font-serif text-3xl sm:text-[36px] font-semibold text-[#18284A] mt-1">
            Holistic Development: Clubs &amp; Societies
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {clubs.map((club) => (
            <div
              key={club.title}
              className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#EFECE6]">
                  <img
                    src={club.image}
                    alt={club.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#18284A]/90 text-white px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wider">
                    {club.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-[#18284A]">{club.title}</h3>
                  <div className="text-[11px] font-semibold text-[#C9A227] mt-0.5">
                    {club.subtitle}
                  </div>
                  <p className="text-xs leading-relaxed text-[#18284A]/70 mt-2.5">{club.body}</p>
                </div>
              </div>
              <div className="px-5 py-3 border-t border-[#E5E7EB] flex items-center gap-1.5 text-[11px] text-[#18284A]/70">
                <Calendar className="w-3.5 h-3.5 text-[#C9A227]" />
                {club.schedule}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-[#EFECE6] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              <Calendar className="w-3.5 h-3.5" />
              SESSION TIMELINE
            </span>
            <h3 className="font-serif text-3xl font-semibold text-[#18284A] leading-tight">
              2027/2028 Academic Session Calendar
            </h3>
            <p className="text-xs leading-relaxed text-[#18284A]/75">
              Crestwood operates a disciplined three-term academic schedule synchronized with
              national testing bodies to ensure seamless preparation and balanced breaks.
            </p>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 rounded-lg bg-[#18284A] hover:bg-[#22355E] text-white text-xs font-semibold px-5 py-2.5 transition-colors"
            >
              Download Full PDF Calendar
              <Download className="w-3.5 h-3.5 text-[#F5C542]" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {calendarTerms.map((term) => (
              <div
                key={term.num}
                className="bg-white rounded-xl border border-[#E5E7EB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FBFAF7] border border-[#E5E7EB] flex flex-col items-center justify-center shrink-0">
                    <span className="text-[8.5px] font-semibold uppercase text-[#C9A227]">
                      TERM
                    </span>
                    <span className="font-serif text-sm font-bold text-[#18284A]">{term.num}</span>
                  </div>
                  <div>
                    <div className="font-serif text-sm font-semibold text-[#18284A]">
                      {term.title}
                    </div>
                    <div className="text-[11px] text-[#18284A]/65">{term.sub}</div>
                  </div>
                </div>
                <div className="sm:text-right">
                  <div className="text-xs font-semibold text-[#18284A]">{term.dates}</div>
                  <div className="text-[10.5px] font-medium text-[#C9A227]">{term.weeks}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Prepare Your Child for Global Scholarship"
        primaryLabel="Apply for Admission"
      />
    </div>
  );
}
