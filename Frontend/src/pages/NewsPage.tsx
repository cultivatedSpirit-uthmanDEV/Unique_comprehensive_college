import { useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Download, FileText, Send } from 'lucide-react';

const dispatches = [
  {
    category: 'Admissions',
    date: '14 October 2027',
    title: '2027/2028 National Entrance Examination Dates Published',
    summary:
      'Prospective candidates for JSS1 entrance and mid-stream transfer into SS1 can now book assessment slots for the first sitting on November 18th.',
    image: '/images/IMG-20261102-WA0032.jpg',
    cta: 'Read Full Notice',
  },
  {
    category: 'Academic Excellence',
    date: '04 October 2027',
    title: 'Crestwood Celebrates Outstanding 2026/2027 WAEC & NECO Results',
    summary:
      'Our graduating class recorded a 99.8% credit pass rate in 5 subjects including Mathematics and English, with 42 scholars scoring straight A1s.',
    image: '/images/IMG-20261102-WA0029.jpg',
    cta: 'Read Full Story',
  },
  {
    category: 'Campus Life',
    date: '28 September 2027',
    title: 'Annual Inter-House Sports Festival: Green House Defends Championship',
    summary:
      'The quadrennial track and field fiesta is set for November 12th at the Teslim Balogun Stadium complex with parents cordially invited.',
    image: '/images/IMG-20261102-WA0040.jpg',
    cta: 'Read Full Story',
  },
  {
    category: 'STEM',
    date: '15 September 2027',
    title: 'JETS Club Inaugurates New Renewable Energy Laboratory',
    summary:
      'Students demonstrate solar-powered irrigation prototypes constructed during the third-term long vacation robotics bootcamp.',
    image: '/images/IMG-20261102-WA0034.jpg',
    cta: 'Read Full Story',
  },
];

const termEvents = [
  {
    month: 'OCT',
    day: '23',
    title: 'Mid-Term Continuous Assessment (CA) Week',
    detail: 'JSS1 through SS3 all departments. Comprehensive subject testing.',
  },
  {
    month: 'NOV',
    day: '06',
    title: 'Parent-Teacher Consultation & Open Day',
    detail: 'Founders Auditorium, 10:00 AM – 3:00 PM. Progress review meetings.',
  },
  {
    month: 'NOV',
    day: '20',
    title: 'Visiting Day & Inter-House Debate Finals',
    detail: 'Boarding house grounds. Oratory presentations from all houses.',
  },
];

export function NewsPage() {
  const [email, setEmail] = useState('');
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  }

  return (
    <div>
      <section className="bg-[#18284A] text-white pt-12 pb-14">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
              &bull; GAZETTE &amp; CHRONICLES
            </span>
            <h1 className="font-serif text-4xl sm:text-[46px] font-semibold leading-tight">
              School News &amp; <span className="text-[#F5C542]">Termly Events</span>
            </h1>
            <p className="text-sm text-white/75 max-w-xl">
              Stay informed on campus milestones, academic achievements, and vital announcements for
              parents and scholars.
            </p>
          </div>

          <div className="rounded-xl bg-white text-[#18284A] px-4 py-3 flex items-center gap-3 shrink-0 shadow-md">
            <Calendar className="w-5 h-5 text-[#C9A227]" />
            <div>
              <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                ACTIVE SESSION
              </div>
              <div className="text-xs font-bold">2027/2028 &bull; First Term</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-[#18284A]">Recent Dispatches</h2>
            <span className="text-xs text-[#18284A]/60">Showing 4 Latest Bulletins</span>
          </div>

          <div className="space-y-5">
            {dispatches.map((item) => (
              <article
                key={item.title}
                className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-xs"
              >
                <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto bg-[#EFECE6]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 font-semibold text-[#8A6D1C]">
                        &bull; {item.category}
                      </span>
                      <span className="text-[#18284A]/60">{item.date}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#18284A] leading-snug mt-3">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#18284A]/70 mt-2">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E5E7EB]/70">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18284A] hover:text-[#C9A227] cursor-pointer">
                      {item.cta}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-xs">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
              KEY ENGAGEMENTS
            </span>
            <h3 className="font-serif text-xl font-semibold text-[#18284A] mt-1">
              Upcoming Term Calendar
            </h3>
            <div className="text-xs text-[#18284A]/60 mb-5">First Term, 2027/2028 Session</div>

            <div className="space-y-4">
              {termEvents.map((ev) => (
                <div key={ev.title} className="flex items-start gap-3.5">
                  <div className="w-11 h-12 rounded-lg bg-[#FBFAF7] border border-[#E5E7EB] flex flex-col items-center justify-center shrink-0">
                    <span className="text-[9px] font-semibold uppercase text-[#C9A227]">
                      {ev.month}
                    </span>
                    <span className="font-serif text-sm font-bold text-[#18284A]">{ev.day}</span>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#18284A] leading-snug">
                      {ev.title}
                    </div>
                    <p className="text-[11px] text-[#18284A]/65 mt-0.5 leading-relaxed">
                      {ev.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
              <button
                type="button"
                className="w-full rounded-xl bg-[#FBFAF7] hover:bg-[#EFECE6] border border-[#E5E7EB] px-4 py-3 flex items-center justify-between text-left transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-[#C9A227]" />
                  <div>
                    <div className="text-xs font-semibold text-[#18284A]">
                      2027/2028 Termly Calendar
                    </div>
                    <div className="text-[10px] text-[#18284A]/60">PDF Document (1.4 MB)</div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#18284A]" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#18284A] text-white p-6 shadow-md">
            <h3 className="font-serif text-xl font-semibold leading-snug">
              School Bulletins via Email / SMS
            </h3>
            <p className="text-xs text-white/75 leading-relaxed mt-2">
              Receive prompt alerts regarding academic fixtures, emergency notices, and termly fee
              structures directly.
            </p>

            {subscribed ? (
              <div className="mt-5 rounded-xl bg-white/10 border border-white/15 p-4 flex items-center gap-2.5 text-xs text-[#F5C542]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Subscribed! You will receive Crestwood bulletins at your address.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 space-y-3">
                <div>
                  <label className="block text-[10.5px] text-white/75 mb-1">
                    Parent or Guardian Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="parent.guardian@crestwood.edu.ng"
                    className="w-full rounded-lg bg-white text-[#18284A] text-xs px-3.5 py-2.5 placeholder:text-[#18284A]/45 focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>
                <label className="flex items-center gap-2 text-[11px] text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={smsOptIn}
                    onChange={(e) => setSmsOptIn(e.target.checked)}
                    className="rounded border-white/30 accent-[#F5C542]"
                  />
                  Include SMS critical alert updates
                </label>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#F5C542] hover:bg-[#E5B42E] text-[#18284A] font-semibold text-xs py-2.5 inline-flex items-center justify-center gap-2 transition-colors"
                >
                  Subscribe to Bulletins
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
