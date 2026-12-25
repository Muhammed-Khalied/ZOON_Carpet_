import React from 'react';
import { useApp } from '../context/AppContext';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', compact = false }) => {
  const { t } = useApp();

  return (
    <a href="#" className="group inline-flex items-center gap-2.5 focus:outline-none">
      {/* Stylized Woven Rug Crest Icon in Red & Gold */}
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D92323] shadow-md ring-2 ring-[#FFC72C] transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-7 w-7"
          aria-hidden="true"
        >
          {/* Outer woven border */}
          <rect
            x="5"
            y="6"
            width="26"
            height="24"
            rx="3"
            stroke="#FFC72C"
            strokeWidth="2.2"
            fill="#B01A1A"
          />
          {/* Inner Persian diamond medallion */}
          <path
            d="M18 10L25 18L18 26L11 18L18 10Z"
            fill="#FFC72C"
          />
          <path
            d="M18 14L21.5 18L18 22L14.5 18L18 14Z"
            fill="#D92323"
          />
          {/* Fringe tassels left & right */}
          <path
            d="M2.5 10H5M2.5 14H5M2.5 18H5M2.5 22H5M2.5 26H5M31 10H33.5M31 14H33.5M31 18H33.5M31 22H33.5M31 26H33.5"
            stroke="#FFFDF9"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1">
          <span
            className={`font-impact text-2xl tracking-wide uppercase ${
              variant === 'light' ? 'text-white' : 'text-[#1A1A1A]'
            }`}
          >
            CARPET
          </span>
          <span className="font-impact text-2xl tracking-wide uppercase text-[#D92323]">
            ZOONE
          </span>
        </div>
        {!compact && (
          <span
            className={`mt-0.5 text-[10px] font-extrabold tracking-[0.18em] uppercase ${
              variant === 'light' ? 'text-[#FFC72C]' : 'text-[#D92323]'
            }`}
          >
            {t.brandTag}
          </span>
        )}
      </div>
    </a>
  );
};
