interface CrestwoodLogoProps {
  variant?: 'light' | 'dark';
}

export function CrestwoodLogo({ variant = 'light' }: CrestwoodLogoProps) {
  const titleColor = variant === 'light' ? 'text-[#18284A]' : 'text-white';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        width="32"
        height="36"
        viewBox="0 0 32 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 1.5L3 6.2V16.8C3 25.1 8.5 31.9 16 34.5C23.5 31.9 29 25.1 29 16.8V6.2L16 1.5Z"
          fill="#18284A"
          stroke="#C9A227"
          strokeWidth="1.5"
        />
        <path
          d="M9.5 12.5C11.8 11.4 14.3 11.7 16 13.1C17.7 11.7 20.2 11.4 22.5 12.5V22.2C20.2 21.1 17.7 21.4 16 22.8C14.3 21.4 11.8 21.1 9.5 22.2V12.5Z"
          fill="#F5C542"
        />
        <path d="M16 13.1V22.8" stroke="#18284A" strokeWidth="1.4" />
        <circle cx="16" cy="8.2" r="1.5" fill="#F5C542" />
      </svg>
      <div className="leading-tight">
        <div className={`font-serif text-[19px] font-bold tracking-tight ${titleColor}`}>
          Crestwood
        </div>
        <div className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
          EXCELLENCE &amp; CHARACTER
        </div>
      </div>
    </div>
  );
}
