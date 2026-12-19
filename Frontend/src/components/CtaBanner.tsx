import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function CtaBanner({
  eyebrow = 'ADMISSIONS CYCLE 2027/2028',
  title = "Ready to secure your child's future at Crestwood?",
  description = 'Take the first step toward an exceptional secondary education. Submit an inquiry form or speak directly with our admissions counsellors today.',
  primaryLabel = 'Begin Admission',
  primaryTo = '/apply',
}: CtaBannerProps) {
  return (
    <section className="py-12 px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto rounded-2xl bg-[#18284A] text-white px-6 sm:px-12 py-10 sm:py-12 relative overflow-hidden">
        <div
          className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/[0.04] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -left-10 -bottom-16 w-48 h-48 rounded-full bg-white/[0.03] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-white/10 border border-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
              {eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-[34px] font-semibold leading-tight mt-4">
              {title}
            </h2>
            <p className="text-sm text-white/75 leading-relaxed mt-3">{description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={primaryTo}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5C542] hover:bg-[#E5B42E] text-[#18284A] font-semibold text-sm px-6 py-3 transition-colors shadow-sm"
            >
              {primaryLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+23412345678"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white font-medium text-sm px-5 py-3 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F5C542]" />
              +234 1 234 5678
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
