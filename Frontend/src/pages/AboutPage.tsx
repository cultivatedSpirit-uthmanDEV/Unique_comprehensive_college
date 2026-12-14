import {
  Award,
  CheckCircle2,
  Compass,
  Eye,
  Flag,
  GraduationCap,
  HeartHandshake,
  Mail,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';

const values = [
  {
    num: 'VALUE 01',
    title: 'Integrity',
    subtitle: '(Iwa Rere)',
    body: 'Uncompromising moral rectitude in scholarship and life. We teach that honesty and character outrank raw brilliance.',
    footer: 'Honesty • Truth',
    icon: Scale,
  },
  {
    num: 'VALUE 02',
    title: 'Academic Excellence',
    subtitle: '',
    body: 'Pursuit of mastery across sciences, arts, and commercial disciplines through relentless curiosity and structured inquiry.',
    footer: 'Mastery • Rigor',
    icon: GraduationCap,
  },
  {
    num: 'VALUE 03',
    title: 'Diligence & Grit',
    subtitle: '',
    body: 'Rewarding hard work, perseverance, and curiosity. Developing tenacity that endures setbacks and flourishes under pressure.',
    footer: 'Resilience • Drive',
    icon: Compass,
  },
  {
    num: 'VALUE 04',
    title: 'Community & Service',
    subtitle: '',
    body: 'Fostering unity, mutual respect, and civic duty across Nigeria. Instilling the sacred ethos of servant leadership in every student.',
    footer: 'Unity • Civic Pride',
    icon: Users,
  },
];

const leaders = [
  {
    name: 'Dr. Babatunde Balogun, Ph.D.',
    role: 'PRINCIPAL',
    title: 'Principal & Chief Academic Officer',
    bio: 'Leads academic strategy, faculty mentoring, and institutional standards across Junior and Senior Secondary.',
    email: 'principal@crestwood.edu.ng',
    image: '/images/IMG-20261102-WA0030.jpg',
  },
  {
    name: 'Mrs. Funmilayo Adeleke, M.Ed.',
    role: 'VICE PRINCIPAL',
    title: 'Vice Principal, Academics & Curriculum',
    bio: 'Oversees NERDC, WAEC, NECO, and Cambridge IGCSE curriculum delivery and continuous assessment quality.',
    email: 'vp.academics@crestwood.edu.ng',
    image: '/images/IMG-20261102-WA0031.jpg',
  },
  {
    name: 'Mr. Chinedu Okonkwo, B.Sc.',
    role: 'ADMISSIONS',
    title: 'Head of Admissions & Student Welfare',
    bio: 'Directs family matriculation, scholarship awards, and student boarding integration with a passionate commitment to child safeguarding.',
    email: 'admissions@crestwood.edu.ng',
    image: '/images/IMG-20261102-WA0037.jpg',
  },
];

export function AboutPage() {
  return (
    <div>
      <section className="bg-[#18284A] text-white pt-10 pb-14">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-[11px] text-white/60 mb-4">
            Home / <span className="text-[#F5C542]">About Us</span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
            &bull; HERITAGE &bull; SCHOLARSHIP &bull; CHARACTER
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-4">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-4xl sm:text-[46px] font-semibold leading-[1.12] text-[#F5C542]">
                Cultivating Intellect, Character, and Purpose Since 1994
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-white/80 leading-relaxed">
                Over three decades of shaping conscientious scholars, pioneering thinkers, and
                civic-minded ambassadors poised for global achievement.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-[16/7] bg-[#111D38]">
            <img
              src="/images/IMG-20261102-WA0044.jpg"
              alt="Crestwood Secondary School students and staff"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              OUR GENESIS &bull; VICTORIA ISLAND
            </span>
            <h2 className="font-serif text-3xl sm:text-[36px] font-semibold text-[#18284A] leading-tight">
              From an Inspired Cohort to a Continental Standard
            </h2>
            <p className="text-sm leading-relaxed text-[#18284A]/75">
              In September 1994, Crestwood Secondary School welcomed its foundational intake of 34
              scholars in an intimate bungalow overlooking the serene lagoons of Victoria Island,
              Lagos. Rooted in the firm conviction that post-primary education in Nigeria ought to
              pair fierce intellectual exploration with unwavering moral fortitude, our founders
              sought to create a nurturing haven away from educational compromise.
            </p>
            <p className="text-sm leading-relaxed text-[#18284A]/75">
              Through steady expansion, modern infrastructural investments, and an unrelenting
              commitment to faculty pedagogy, Crestwood blossomed into one of Nigeria&rsquo;s
              premier co-educational day and boarding secondary academies. Today, our 14-acre secure
              campus accommodates state-of-the-art STEM research centers, expansive arts studios,
              residential boarding houses, and Olympic-grade athletic pavilions.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-7 shadow-sm">
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9A227]">
                &mdash; FOUNDING MANIFESTO
              </div>
              <blockquote className="font-serif italic text-lg leading-relaxed text-[#18284A] mt-3">
                &ldquo;We did not build Crestwood merely to coach children for national
                examinations; we founded it to awaken the conscience, dignify character, and
                cultivate young minds capable of transforming Nigeria and the world.&rdquo;
              </blockquote>
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-[#E5E7EB]">
                <img
                  src="/images/IMG-20261102-WA0030.jpg"
                  alt="Chief O. S. Adeyemi, CFR"
                  className="w-11 h-11 rounded-full object-cover border border-[#C9A227]"
                />
                <div>
                  <div className="font-serif text-sm font-bold text-[#18284A]">
                    Chief O. S. Adeyemi, CFR
                  </div>
                  <div className="text-[11px] text-[#18284A]/65">
                    Founder &amp; Chairman of Council Emeritus
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#18284A] text-white px-5 py-4 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#F5C542] shrink-0" />
              <div>
                <div className="text-xs font-semibold">Council of Independent Colleges</div>
                <div className="text-[11px] text-white/70">
                  Charter Institutional Member &bull; Reg. #NG-094
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EFECE6]/70 py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              GUIDING COMPASS
            </span>
            <h2 className="font-serif text-3xl sm:text-[36px] font-semibold text-[#18284A] mt-1">
              Our Mission &amp; Vision
            </h2>
            <p className="text-xs text-[#18284A]/70 mt-2">
              The ideological pillars that govern our pedagogy, student mentorship, and strategic
              roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-[#EFECE6] text-[#18284A] flex items-center justify-center mb-5">
                <Flag className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                INSTITUTIONAL PURPOSE
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#18284A] mt-1">
                Our Mission
              </h3>
              <p className="text-sm leading-relaxed text-[#18284A]/75 mt-3">
                To nurture academically resilient, ethically grounded, and creative leaders through
                holistic secondary education aligned with Nigerian national development and global
                excellence.
              </p>
              <div className="text-xs font-semibold text-[#18284A] mt-6 pt-4 border-t border-[#E5E7EB] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542]" />
                Committed to Intellectual rigor &amp; civic service
              </div>
            </div>

            <div className="bg-[#18284A] text-white rounded-2xl p-8 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-white/10 text-[#F5C542] flex items-center justify-center mb-5">
                <Eye className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
                THE HORIZON
              </span>
              <h3 className="font-serif text-2xl font-semibold text-white mt-1">Our Vision</h3>
              <p className="text-sm leading-relaxed text-white/80 mt-3">
                To be the benchmark for secondary education in West Africa, inspiring lifelong
                scholarship, integrity, and social impact.
              </p>
              <div className="text-xs font-semibold text-[#F5C542] mt-6 pt-4 border-t border-white/15 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542]" />
                Setting the standard across Sub-Saharan Africa
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              MORAL FOUNDATIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-[36px] font-semibold text-[#18284A] mt-1">
              Our Core Values
            </h2>
            <p className="text-xs text-[#18284A]/70 mt-1.5 max-w-lg">
              These four non-negotiable tenets shape daily life in our classrooms, sports pitches,
              and dormitories.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5E7EB] px-3.5 py-1.5 text-[11px] font-medium text-[#18284A]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C9A227]" />
            The Crestwood Code of Conduct
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.num}
                className="bg-white rounded-xl border border-[#E5E7EB] p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-[#EFECE6] text-[#18284A] flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                    {v.num}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#18284A] mt-1">{v.title}</h3>
                  {v.subtitle && (
                    <div className="text-[11px] text-[#18284A]/60 italic">{v.subtitle}</div>
                  )}
                  <p className="text-xs leading-relaxed text-[#18284A]/70 mt-2.5">{v.body}</p>
                </div>
                <div className="text-[11px] font-semibold text-[#C9A227] mt-5 pt-3 border-t border-[#E5E7EB]/70">
                  {v.footer}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#EFECE6]/50 py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              GOVERNANCE &amp; CARE
            </span>
            <h2 className="font-serif text-3xl sm:text-[36px] font-semibold text-[#18284A] mt-1">
              School Leadership &amp; Administration
            </h2>
            <p className="text-xs text-[#18284A]/70 mt-2">
              Seasoned instructional leaders dedicated to maintaining international benchmarks and
              pastoral care for every Crestwood student.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leaders.map((leader) => (
              <div
                key={leader.name}
                className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-xs flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#EFECE6]">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#18284A] text-[#F5C542] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">
                    {leader.role}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#18284A]">
                      {leader.name}
                    </h3>
                    <div className="text-xs font-medium text-[#C9A227] mt-0.5">{leader.title}</div>
                    <p className="text-xs leading-relaxed text-[#18284A]/70 mt-3">{leader.bio}</p>
                  </div>
                  <a
                    href={`mailto:${leader.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#18284A]/80 hover:text-[#18284A] mt-5 pt-4 border-t border-[#E5E7EB]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#C9A227]" />
                    {leader.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              title: 'WAEC & NECO Accredited',
              sub: 'Approved Examination Center • Lagos State',
              icon: Award,
            },
            {
              title: 'Lagos State Quality',
              sub: 'Assurance Certified • Ministry of Basic Education',
              icon: ShieldCheck,
            },
            {
              title: 'Pastoral & Safeguarding',
              sub: '24/7 Student Welfare & Boarding Care',
              icon: HeartHandshake,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-[#E5E7EB] p-5 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EFECE6] text-[#C9A227] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif text-sm font-semibold text-[#18284A]">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#18284A]/65 mt-0.5">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
