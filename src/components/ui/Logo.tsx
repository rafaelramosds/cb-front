interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export function Logo({ size = 'md', showTagline = false }: LogoProps) {
  const sizes = {
    sm: { icon: 28, fontSize: 'text-lg', tagFontSize: 'text-[9px]' },
    md: { icon: 36, fontSize: 'text-2xl', tagFontSize: 'text-[10px]' },
    lg: { icon: 52, fontSize: 'text-4xl', tagFontSize: 'text-xs' },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Icon: open book with star */}
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Background pill */}
        <rect width="40" height="40" rx="10" fill="var(--bb-primary)" />

        {/* Open book pages */}
        <path
          d="M20 30V14M20 14C20 14 16 12 10 13V29C16 28 20 30 20 30Z"
          fill="white"
          fillOpacity="0.95"
        />
        <path
          d="M20 30V14M20 14C20 14 24 12 30 13V29C24 28 20 30 20 30Z"
          fill="white"
          fillOpacity="0.75"
        />
        {/* Spine line */}
        <line x1="20" y1="13" x2="20" y2="30" stroke="white" strokeWidth="1.5" strokeOpacity="0.5" />

        {/* Star badge top-right */}
        <circle cx="30" cy="11" r="7" fill="var(--bb-amber-star)" />
        <path
          d="M30 7.5l.9 2.7h2.8l-2.3 1.7.9 2.7L30 13l-2.3 1.6.9-2.7-2.3-1.7h2.8z"
          fill="white"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`${s.fontSize} font-black tracking-tight`}
          style={{ color: 'var(--bb-text)' }}
        >
          Book
          <span style={{ color: 'var(--bb-primary)' }}>Box</span>
        </span>
        {showTagline && (
          <span
            className={`${s.tagFontSize} font-medium tracking-widest uppercase mt-0.5`}
            style={{ color: 'var(--bb-text-3)' }}
          >
            by Controlbox
          </span>
        )}
      </div>
    </div>
  );
}
