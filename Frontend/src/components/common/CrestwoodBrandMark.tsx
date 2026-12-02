interface CrestwoodBrandMarkProps {
  variant?: 'light' | 'dark';
  subtitle?: string;
}

export function CrestwoodBrandMark({
  variant = 'dark',
  subtitle = 'VICTORIA ISLAND • EST. 1998',
}: CrestwoodBrandMarkProps) {
  const isLightText = variant === 'light';

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
          isLightText
            ? 'border-[#D4AF37]/40 bg-[#131E3A] text-[#D4AF37]'
            : 'border-[#D4AF37]/50 bg-[#0B132B] text-[#D4AF37]'
        } shadow-sm`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M16 3L5 7.5V15.5C5 22.3 9.7 27.9 16 29.5C22.3 27.9 27 22.3 27 15.5V7.5L16 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16 7.5V24.5M10.5 13.5H21.5M12 18.5C13.2 19.6 14.5 20.2 16 20.2C17.5 20.2 18.8 19.6 20 18.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block font-serif text-lg font-semibold tracking-tight ${
            isLightText ? 'text-white' : 'text-[#0B132B]'
          }`}
        >
          Crestwood College
        </span>
        <span
          className={`block text-[10px] font-semibold tracking-[0.16em] uppercase ${
            isLightText ? 'text-[#D4AF37]' : 'text-[#9E7C14]'
          }`}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
}
