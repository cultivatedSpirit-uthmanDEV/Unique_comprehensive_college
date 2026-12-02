import { useEffect, useState } from 'react';
import { Bell, Calendar, MapPin } from 'lucide-react';
import { publicService } from '../../api/services/publicService';
import { NewsBulletinItem } from '../../types/public.types';

const CATEGORIES = ['All', 'Admissions', 'Academic', 'Campus Life', 'Notice'] as const;

const CATEGORY_STYLES: Record<NewsBulletinItem['category'], string> = {
  Admissions: 'border-[#D4AF37]/50 bg-[#FFFBEB] text-[#856404]',
  Academic: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'Campus Life': 'border-indigo-200 bg-indigo-50 text-indigo-800',
  Notice: 'border-slate-200 bg-slate-100 text-slate-700',
};

export function NewsEventsSection() {
  const [items, setItems] = useState<NewsBulletinItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    publicService
      .getNewsBulletin()
      .then((data) => {
        if (mounted) setItems(data);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredItems =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <section id="bulletin" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold tracking-wider text-[#9E7C14] uppercase">
              <Bell className="h-3.5 w-3.5" />
              <span>Dynamic Bulletin Board</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#0B132B] sm:text-4xl">
              Official News, Term Dates &amp; Events
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#0B132B] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {loading
            ? [1, 2, 3, 4].map((idx) => (
                <div
                  key={idx}
                  className="h-44 animate-pulse rounded-2xl bg-slate-100"
                />
              ))
            : filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition hover:border-[#D4AF37]/60 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          CATEGORY_STYLES[item.category]
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        Published {item.publishedAt}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#0B132B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                  </div>

                  {(item.eventDate || item.location) && (
                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-600">
                      {item.eventDate && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#9E7C14]" />
                          {item.eventDate}
                        </span>
                      )}
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#9E7C14]" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  )}
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}
