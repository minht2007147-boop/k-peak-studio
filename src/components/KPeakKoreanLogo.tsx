import React from 'react';

interface KPeakKoreanLogoProps {
  compact?: boolean;
  isDark?: boolean;
  className?: string;
}

/**
 * Exclusive Luxury Crest Logo for K-Peak Practice Studio (Kyunghee 3):
 * - Geometric Book-Shield in Royal Indigo (#312E81 -> #4F46E5) & Brushed Gold (#D97706 -> #F59E0B)
 * - Traditional Korean Academic Crimson Stamp Seal (#BE123C) inscribed with "경희 3"
 * - Crisp wordmark "K-PEAK" + "KYUNGHEE STUDIO" with metallic shimmer sweep on hover
 */
export const KPeakKoreanLogo: React.FC<KPeakKoreanLogoProps> = ({
  compact = false,
  isDark = false,
  className = '',
}) => {
  return (
    <div
      className={`group inline-flex shrink-0 items-center gap-2.5 select-none ${className}`}
    >
      {/* Crest + Crimson Seal SVG */}
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-[0_4px_14px_-2px_rgba(49,46,129,0.35)] ring-1 ring-amber-400/45 transition-transform duration-200 group-hover:scale-[1.04] ${
          compact ? 'h-8 w-8' : 'h-10 w-10'
        }`}
      >
        <svg
          viewBox="0 0 48 48"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="kpeakIndigoShield" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="55%" stopColor="#312E81" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
            <linearGradient id="kpeakBrushedGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="48%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>

          {/* Outer Royal Indigo Shield Base */}
          <rect width="48" height="48" rx="11" fill="url(#kpeakIndigoShield)" />

          {/* Subtle Brushed Gold Inner Frame */}
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="8.5"
            fill="none"
            stroke="url(#kpeakBrushedGold)"
            strokeWidth="1.25"
            strokeOpacity="0.72"
          />

          {/* Geometric Open Book Wings */}
          <path
            d="M10 15.5C14.5 14 19.5 15 24 17.8C28.5 15 33.5 14 38 15.5V31.5C33.5 30 28.5 30.8 24 33.5C19.5 30.8 14.5 30 10 31.5V15.5Z"
            fill="none"
            stroke="url(#kpeakBrushedGold)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line
            x1="24"
            y1="17.8"
            x2="24"
            y2="33.5"
            stroke="#FDE68A"
            strokeWidth="1.4"
            strokeOpacity="0.85"
          />
          {/* Peak Chevron Crown above Book */}
          <path
            d="M17.5 12.2L24 7.5L30.5 12.2"
            fill="none"
            stroke="url(#kpeakBrushedGold)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Academic Crimson Seal Stamp (인장) bottom-right */}
          <rect
            x="22"
            y="25.5"
            width="22"
            height="18.5"
            rx="4"
            fill="#BE123C"
            stroke="#FDA4AF"
            strokeWidth="0.9"
          />
          <text
            x="33"
            y="37.5"
            textAnchor="middle"
            fill="#FFF1F2"
            fontSize="8.2"
            fontWeight="900"
            style={{ fontFamily: 'Pretendard, Noto Sans KR, sans-serif' }}
          >
            경희3
          </text>
        </svg>

        {/* Metallic Shimmer Sweep on Hover */}
        <span
          aria-hidden="true"
          className="holo-shimmer-beam pointer-events-none absolute inset-y-0 left-0 w-2/3"
        />
      </div>

      {/* Brand Wordmark */}
      {!compact ? (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className={`text-[16px] font-black tracking-tight ${
                isDark ? 'text-white' : 'text-[#0F172A]'
              }`}
            >
              K-PEAK
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#D97706] to-[#F59E0B]" />
          </div>
          <span
            className={`mt-0.5 hidden font-mono text-[9.5px] font-bold tracking-[0.18em] uppercase sm:block ${
              isDark ? 'text-indigo-300/90' : 'text-[#4F46E5]'
            }`}
          >
            KYUNGHEE STUDIO
          </span>
        </div>
      ) : (
        <span
          className={`text-xs font-black tracking-tight ${
            isDark ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          K-PEAK
        </span>
      )}
    </div>
  );
};
