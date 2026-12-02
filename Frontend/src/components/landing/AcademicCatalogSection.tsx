import { useEffect, useState } from 'react';
import { BookMarked, Check, Compass, Home, Layers, Microscope } from 'lucide-react';
import { publicService } from '../../api/services/publicService';
import { AcademicProgram, AcademicTrack } from '../../types/public.types';

const EXTRACURRICULARS = [
  {
    name: 'Lugard & Heritage Boarding Houses',
    tag: 'Residential Life',
    detail:
      'Supervised boarding quarters with evening prep hours, pastoral housemasters, and Sanatorium Class-A medical care.',
    icon: Home,
  },
  {
    name: 'STEM, Robotics & Physics Guild',
    tag: 'Innovation',
    detail:
      'CAD engineering, Python algorithms, Olympiad mathematics, and applied experimental mechanics laboratories.',
    icon: Microscope,
  },
  {
    name: 'Parliamentary Debate & Model UN',
    tag: 'Leadership',
    detail:
      'Constitutional rhetoric, civic ethics, and international diplomacy competitions across West Africa and Europe.',
    icon: Compass,
  },
];

export function AcademicCatalogSection() {
  const [programs, setPrograms] = useState<AcademicProgram[]>([]);
  const [activeTrack, setActiveTrack] = useState<AcademicTrack>('SENIOR_SECONDARY');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    publicService
      .getAcademicCatalog()
      .then((data) => {
        if (mounted) {
          setPrograms(data);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const currentProgram =
    programs.find((p) => p.track === activeTrack) ?? programs[0];

  return (
    <section
      id="academics"
      className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold tracking-wider text-[#9E7C14] uppercase">
              <BookMarked className="h-3.5 w-3.5" />
              <span>Academic Catalog &amp; Co-Curriculars</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#0B132B] sm:text-4xl">
              Structured Pathways from JSS 1 to Sixth Form
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Every cohort follows an accredited syllabus integrating Nigerian
              national standards with Cambridge International benchmarks.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Academic Tracks"
            className="inline-flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs"
          >
            {programs.map((program) => {
              const isActive = program.track === activeTrack;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTrack(program.track)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'bg-[#0B132B] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B132B]'
                  }`}
                >
                  {program.trackLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10">
          {loading || !currentProgram ? (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="h-64 animate-pulse rounded-2xl bg-slate-200 lg:col-span-5" />
              <div className="h-64 animate-pulse rounded-2xl bg-slate-200 lg:col-span-7" />
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#FFFBEB] px-3 py-1 text-xs font-semibold text-[#856404]">
                    <Layers className="h-3.5 w-3.5" />
                    {currentProgram.trackLabel}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0B132B]">
                    {currentProgram.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {currentProgram.description}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                    <div>
                      <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Examining Boards
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {currentProgram.examBoards.map((board) => (
                          <span
                            key={board}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#0B132B]"
                          >
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            {board}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Load Standard
                      </span>
                      <p className="mt-1 text-sm font-semibold text-[#0B132B]">
                        {currentProgram.creditRequirement}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-[#F8FAFC] p-4 text-xs text-slate-600">
                  Enrolled scholars manage subject registration and timetable
                  allocations directly inside the{' '}
                  <span className="font-semibold text-[#0B132B]">
                    Student Portal
                  </span>
                  .
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h4 className="font-sans text-sm font-bold tracking-wide text-[#0B132B] uppercase">
                    Representative Course Units
                  </h4>
                  <span className="text-xs font-medium text-slate-500">
                    {currentProgram.subjects.length} Highlighted Subjects
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {currentProgram.subjects.map((subject) => (
                    <div
                      key={subject.code}
                      className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-[#F8FAFC] px-4 py-3.5 transition hover:border-[#D4AF37]/60 hover:bg-white"
                    >
                      <div className="min-w-0 pr-3">
                        <p className="truncate text-sm font-semibold text-[#0B132B]">
                          {subject.name}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                          {subject.category} Track
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md border border-[#D4AF37]/40 bg-[#FFFBEB] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#856404]">
                        {subject.code}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {EXTRACURRICULARS.map((club) => {
            const Icon = club.icon;
            return (
              <div
                key={club.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                    {club.tag}
                  </span>
                  <Icon className="h-5 w-5 text-[#9E7C14]" />
                </div>
                <h4 className="mt-4 font-serif text-lg font-semibold text-[#0B132B]">
                  {club.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {club.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
