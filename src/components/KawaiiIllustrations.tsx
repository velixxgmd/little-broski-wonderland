import React from 'react';
import type { CatExpression } from '@/types/wonderland';

interface SvgProps {
  className?: string;
}

export const KawaiiBow: React.FC<SvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 80 60" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="bowPink" x1="0" y1="0" x2="80" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFD2E6" />
        <stop offset="50%" stopColor="#F59CC5" />
        <stop offset="100%" stopColor="#E177AB" />
      </linearGradient>
      <linearGradient id="bowCenter" x1="30" y1="18" x2="50" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFE6F2" />
        <stop offset="100%" stopColor="#E67FB2" />
      </linearGradient>
    </defs>
    {/* Ribbon tails */}
    <path d="M35 34 L20 55 Q27 57 32 52 L39 38 Z" fill="#E888B7" />
    <path d="M45 34 L60 55 Q53 57 48 52 L41 38 Z" fill="#E888B7" />
    {/* Left loop */}
    <path
      d="M38 28 C25 10, 6 12, 8 29 C10 44, 26 44, 38 33 Z"
      fill="url(#bowPink)"
      stroke="#FFFFFF"
      strokeWidth="2"
    />
    {/* Right loop */}
    <path
      d="M42 28 C55 10, 74 12, 72 29 C70 44, 54 44, 42 33 Z"
      fill="url(#bowPink)"
      stroke="#FFFFFF"
      strokeWidth="2"
    />
    {/* Soft glossy highlights */}
    <ellipse cx="22" cy="23" rx="7" ry="3.5" transform="rotate(-18 22 23)" fill="#FFFFFF" opacity="0.55" />
    <ellipse cx="58" cy="23" rx="7" ry="3.5" transform="rotate(18 58 23)" fill="#FFFFFF" opacity="0.55" />
    {/* Center knot */}
    <rect x="33" y="21" width="14" height="17" rx="7" fill="url(#bowCenter)" stroke="#FFFFFF" strokeWidth="2" />
    <ellipse cx="38" cy="26" rx="2.5" ry="3.5" fill="#FFFFFF" opacity="0.6" />
  </svg>
);

export const KawaiiStar: React.FC<SvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="starGrad" x1="12" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF7C8" />
        <stop offset="55%" stopColor="#FFE08A" />
        <stop offset="100%" stopColor="#F5BD63" />
      </linearGradient>
    </defs>
    <path
      d="M32 6 L39.2 21.8 L56.5 24 L43.8 36 L47.2 53.2 L32 44.8 L16.8 53.2 L20.2 36 L7.5 24 L24.8 21.8 Z"
      fill="url(#starGrad)"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <ellipse cx="26" cy="22" rx="5" ry="2.8" transform="rotate(-25 26 22)" fill="#FFFFFF" opacity="0.7" />
    <circle cx="25" cy="33" r="2.2" fill="#6F447E" />
    <circle cx="39" cy="33" r="2.2" fill="#6F447E" />
    <path d="M29.5 36.5 Q32 39 34.5 36.5" stroke="#6F447E" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="21" cy="36" rx="2.6" ry="1.5" fill="#F8A8C6" opacity="0.75" />
    <ellipse cx="43" cy="36" rx="2.6" ry="1.5" fill="#F8A8C6" opacity="0.75" />
  </svg>
);

export const KawaiiHeart: React.FC<SvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="heartGrad" x1="12" y1="10" x2="54" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFD2E4" />
        <stop offset="55%" stopColor="#F58FBC" />
        <stop offset="100%" stopColor="#DF6EA3" />
      </linearGradient>
    </defs>
    <path
      d="M32 54 C28 50, 8 38, 8 23 C8 14, 15 9, 22.5 9 C27.2 9, 30.5 11.8, 32 14.8 C33.5 11.8, 36.8 9, 41.5 9 C49 9, 56 14, 56 23 C56 38, 36 50, 32 54 Z"
      fill="url(#heartGrad)"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <ellipse cx="21" cy="19" rx="6" ry="3.2" transform="rotate(-32 21 19)" fill="#FFFFFF" opacity="0.65" />
  </svg>
);

export const KawaiiFlower: React.FC<SvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <g stroke="#FFFFFF" strokeWidth="2">
      <circle cx="32" cy="16" r="10.5" fill="#FFD1E4" />
      <circle cx="47" cy="27" r="10.5" fill="#F8BBD0" />
      <circle cx="41" cy="45" r="10.5" fill="#E9D6FF" />
      <circle cx="23" cy="45" r="10.5" fill="#E9D6FF" />
      <circle cx="17" cy="27" r="10.5" fill="#F8BBD0" />
    </g>
    <circle cx="32" cy="32" r="10" fill="#FFE599" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="28.5" cy="31" r="1.6" fill="#6F447E" />
    <circle cx="35.5" cy="31" r="1.6" fill="#6F447E" />
    <path d="M30 34.5 Q32 36.5 34 34.5" stroke="#6F447E" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const KawaiiCloud: React.FC<SvgProps> = ({ className = 'w-12 h-8' }) => (
  <svg viewBox="0 0 88 56" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cloudGrad" x1="12" y1="8" x2="72" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="65%" stopColor="#F2F7FF" />
        <stop offset="100%" stopColor="#DCEBFF" />
      </linearGradient>
    </defs>
    <path
      d="M22 48 H66 C75 48 82 41 82 33 C82 25.5 76 19.5 68.5 19 C66 10.5 58 5 48.5 5 C39 5 31 11 28.5 19.5 C27 19 25 18.8 23.2 18.8 C14 18.8 7 25.5 7 34 C7 41.8 13.5 48 22 48 Z"
      fill="url(#cloudGrad)"
      stroke="#FFFFFF"
      strokeWidth="2.5"
    />
    <circle cx="39" cy="31" r="2" fill="#6F447E" />
    <circle cx="51" cy="31" r="2" fill="#6F447E" />
    <path d="M43 34.5 Q45 36.5 47 34.5" stroke="#6F447E" strokeWidth="1.8" strokeLinecap="round" />
    <ellipse cx="34.5" cy="34" rx="2.6" ry="1.4" fill="#F8BBD0" opacity="0.8" />
    <ellipse cx="55.5" cy="34" rx="2.6" ry="1.4" fill="#F8BBD0" opacity="0.8" />
  </svg>
);

export const KawaiiSparkle: React.FC<SvgProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="sparkleGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF7C8" />
        <stop offset="50%" stopColor="#FFD2EA" />
        <stop offset="100%" stopColor="#DCCBFF" />
      </linearGradient>
    </defs>
    <path
      d="M32 4 C34 21, 43 30, 60 32 C43 34, 34 43, 32 60 C30 43, 21 34, 4 32 C21 30, 30 21, 32 4 Z"
      fill="url(#sparkleGrad)"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="32" r="5" fill="#FFFFFF" opacity="0.8" />
  </svg>
);

export const KawaiiCupcake: React.FC<SvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M16 36 L21 55 H43 L48 36 Z" fill="#DCCBFF" stroke="#FFFFFF" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M25 38 L27 53 M32 38 V53 M39 38 L37 53" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.7" />
    <path
      d="M13 36 C12 26, 20 21, 24 21 C25 14, 39 14, 40 21 C45 21, 52 26, 51 36 C48 40, 16 40, 13 36 Z"
      fill="#FFD0E5"
      stroke="#FFFFFF"
      strokeWidth="2.2"
    />
    <circle cx="32" cy="13" r="5.5" fill="#E982B1" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="24" cy="29" r="1.8" fill="#FFF5DF" />
    <circle cx="35" cy="26" r="1.8" fill="#DDF5E7" />
    <circle cx="42" cy="31" r="1.8" fill="#FFE08A" />
  </svg>
);

export const KawaiiButterfly: React.FC<SvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M31 30 C18 10, 4 14, 8 28 C11 36, 23 36, 31 33 Z" fill="#DCCBFF" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M33 30 C46 10, 60 14, 56 28 C53 36, 41 36, 33 33 Z" fill="#DCCBFF" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M31 35 C20 36, 12 46, 19 52 C25 56, 31 48, 31 39 Z" fill="#F8BBD0" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M33 35 C44 36, 52 46, 45 52 C39 56, 33 48, 33 39 Z" fill="#F8BBD0" stroke="#FFFFFF" strokeWidth="2" />
    <rect x="29.5" y="22" width="5" height="24" rx="2.5" fill="#80528F" />
    <path d="M30 22 Q25 14 21 15 M34 22 Q39 14 43 15" stroke="#80528F" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const KawaiiMushroom: React.FC<SvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect x="24" y="34" width="16" height="22" rx="8" fill="#FFF5DF" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M10 38 C10 18, 54 18, 54 38 C54 42, 10 42, 10 38 Z" fill="#F59AC3" stroke="#FFFFFF" strokeWidth="2.2" />
    <circle cx="24" cy="28" r="4" fill="#FFFFFF" opacity="0.85" />
    <circle cx="40" cy="26" r="3.2" fill="#FFFFFF" opacity="0.85" />
    <circle cx="33" cy="34" r="2.5" fill="#FFFFFF" opacity="0.85" />
  </svg>
);

export const KawaiiGingerbread: React.FC<SvgProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="18" r="11" fill="#E8B892" stroke="#FFFFFF" strokeWidth="2" />
    <path
      d="M20 30 H44 C48 30 48 36 44 36 H39 L43 52 C44 56 38 58 36 54 L32 45 L28 54 C26 58 20 56 21 52 L25 36 H20 C16 36 16 30 20 30 Z"
      fill="#E8B892"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="28" cy="17" r="1.8" fill="#543263" />
    <circle cx="36" cy="17" r="1.8" fill="#543263" />
    <path d="M29 21.5 Q32 24 35 21.5" stroke="#543263" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="32" cy="35" r="2.2" fill="#F8BBD0" />
    <circle cx="32" cy="41" r="2.2" fill="#DDF5E7" />
  </svg>
);

export const KawaiiCastle: React.FC<SvgProps> = ({ className = 'w-32 h-36' }) => (
  <svg viewBox="0 0 140 160" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="castleWall" x1="20" y1="40" x2="120" y2="155" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF5FA" />
        <stop offset="55%" stopColor="#F0E2FF" />
        <stop offset="100%" stopColor="#D7C3F8" />
      </linearGradient>
      <linearGradient id="castleRoof" x1="50" y1="10" x2="90" y2="70" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFD2E6" />
        <stop offset="100%" stopColor="#E484B5" />
      </linearGradient>
    </defs>
    {/* Left & Right side towers */}
    <rect x="20" y="84" width="24" height="66" rx="4" fill="url(#castleWall)" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M16 86 L32 54 L48 86 Z" fill="url(#castleRoof)" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
    <rect x="96" y="84" width="24" height="66" rx="4" fill="url(#castleWall)" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M92 86 L108 54 L124 86 Z" fill="url(#castleRoof)" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
    {/* Main center tower */}
    <rect x="44" y="64" width="52" height="86" rx="6" fill="url(#castleWall)" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M40 66 L70 20 L100 66 Z" fill="url(#castleRoof)" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
    {/* Tiny gold flag */}
    <path d="M70 20 V6 L84 11 L70 16" fill="#FFE08A" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Arch door */}
    <path d="M58 150 V120 C58 112 82 112 82 120 V150 Z" fill="#E982B1" stroke="#FFFFFF" strokeWidth="2" />
    {/* Windows */}
    <circle cx="70" cy="88" r="7" fill="#FFF3C6" stroke="#FFFFFF" strokeWidth="2" />
    <rect x="28" y="102" width="8" height="14" rx="4" fill="#FFF3C6" />
    <rect x="104" y="102" width="8" height="14" rx="4" fill="#FFF3C6" />
  </svg>
);

interface KawaiiKittyProps {
  expression?: CatExpression;
  festive?: boolean;
  className?: string;
}

export const KawaiiKitty: React.FC<KawaiiKittyProps> = ({
  expression = 'happy',
  festive = false,
  className = 'w-44 h-44',
}) => {
  return (
    <svg viewBox="0 0 220 210" fill="none" className={className} role="img" aria-label="Cute white pastel kitty">
      <defs>
        <radialGradient id="kittyBodyGrad" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#FFF6FA" />
          <stop offset="100%" stopColor="#F2DFEE" />
        </radialGradient>
        <linearGradient id="kittyEarInner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD3E6" />
          <stop offset="100%" stopColor="#F5A6CA" />
        </linearGradient>
        <linearGradient id="kittyBowGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD6E9" />
          <stop offset="100%" stopColor="#E982B1" />
        </linearGradient>
      </defs>

      {/* Ground soft shadow */}
      <ellipse cx="110" cy="190" rx="64" ry="12" fill="#B992CE" opacity="0.22" />

      {/* Cute tail */}
      <path
        d="M162 158 C186 154, 198 134, 188 122 C180 113, 168 122, 174 134"
        stroke="#FFFFFF"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M162 158 C186 154, 198 134, 188 122 C180 113, 168 122, 174 134"
        stroke="#F6E6F2"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Rounded body */}
      <ellipse
        cx="110"
        cy="148"
        rx="56"
        ry="42"
        fill="url(#kittyBodyGrad)"
        stroke="#FFFFFF"
        strokeWidth="3"
      />

      {/* Left & Right Ears */}
      <path
        d="M52 84 C44 46, 62 34, 86 58 Z"
        fill="url(#kittyBodyGrad)"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M58 76 C54 54, 64 48, 79 62 Z" fill="url(#kittyEarInner)" />

      <path
        d="M168 84 C176 46, 158 34, 134 58 Z"
        fill="url(#kittyBodyGrad)"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M162 76 C166 54, 156 48, 141 62 Z" fill="url(#kittyEarInner)" />

      {/* Head */}
      <ellipse
        cx="110"
        cy="104"
        rx="68"
        ry="54"
        fill="url(#kittyBodyGrad)"
        stroke="#FFFFFF"
        strokeWidth="3.5"
      />

      {/* Soft forehead highlight */}
      <ellipse cx="90" cy="72" rx="22" ry="9" transform="rotate(-12 90 72)" fill="#FFFFFF" opacity="0.8" />

      {/* Rosy cheeks */}
      <ellipse cx="66" cy="116" rx="11.5" ry="6.5" fill="#F9B2CE" opacity="0.72" />
      <ellipse cx="154" cy="116" rx="11.5" ry="6.5" fill="#F9B2CE" opacity="0.72" />

      {/* Whiskers */}
      <g stroke="#C69EC9" strokeWidth="2.2" strokeLinecap="round" opacity="0.75">
        <path d="M40 108 L54 110" />
        <path d="M38 117 L53 117" />
        <path d="M180 108 L166 110" />
        <path d="M182 117 L167 117" />
      </g>

      {/* Eyes by expression */}
      {expression === 'sleepy' ? (
        <g stroke="#5D376B" strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M74 104 Q84 112 94 104" />
          <path d="M126 104 Q136 112 146 104" />
        </g>
      ) : expression === 'loving' || expression === 'excited' ? (
        <g stroke="#5D376B" strokeWidth="3.6" strokeLinecap="round" fill="none">
          <path d="M74 106 Q84 94 94 106" />
          <path d="M126 106 Q136 94 146 106" />
        </g>
      ) : expression === 'winking' ? (
        <g>
          <path d="M74 104 Q84 95 94 104" stroke="#5D376B" strokeWidth="3.6" strokeLinecap="round" fill="none" />
          <circle cx="136" cy="102" r="9.5" fill="#5D376B" />
          <circle cx="132.5" cy="98.5" r="3.4" fill="#FFFFFF" />
          <circle cx="139.5" cy="105.5" r="1.7" fill="#FFFFFF" />
        </g>
      ) : (
        <g>
          <circle cx="84" cy="102" r="9.5" fill="#5D376B" />
          <circle cx="80.5" cy="98.5" r="3.4" fill="#FFFFFF" />
          <circle cx="87.5" cy="105.5" r="1.7" fill="#FFFFFF" />

          <circle cx="136" cy="102" r="9.5" fill="#5D376B" />
          <circle cx="132.5" cy="98.5" r="3.4" fill="#FFFFFF" />
          <circle cx="139.5" cy="105.5" r="1.7" fill="#FFFFFF" />
        </g>
      )}

      {/* Nose & Mouth */}
      <ellipse cx="110" cy="112" rx="4.2" ry="3" fill="#F18FB8" />
      {expression === 'eating' ? (
        <ellipse cx="110" cy="122" rx="6.5" ry="6" fill="#F18FB8" stroke="#5D376B" strokeWidth="2.2" />
      ) : expression === 'excited' ? (
        <path
          d="M100 116 Q110 130 120 116 Z"
          fill="#F9A8C9"
          stroke="#5D376B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M100 117 Q105 123 110 117 Q115 123 120 117"
          stroke="#5D376B"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
      )}

      {/* Tiny cute paws */}
      <ellipse cx="82" cy="170" rx="15" ry="12" fill="#FFFFFF" stroke="#F0D8EA" strokeWidth="2.5" />
      <ellipse cx="138" cy="170" rx="15" ry="12" fill="#FFFFFF" stroke="#F0D8EA" strokeWidth="2.5" />
      <circle cx="82" cy="172" r="4" fill="#FFD1E4" />
      <circle cx="138" cy="172" r="4" fill="#FFD1E4" />

      {/* Festive Pastel Santa Hat or Classic Pink Bow */}
      {festive ? (
        <g>
          <path
            d="M72 60 C84 18, 134 12, 160 44 C146 46, 138 54, 140 62 Z"
            fill="#F48FB9"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="66" y="54" width="84" height="16" rx="8" fill="#FFFFFF" stroke="#F4D7EA" strokeWidth="2" />
          <circle cx="163" cy="45" r="9" fill="#FFFFFF" stroke="#F4D7EA" strokeWidth="2" />
        </g>
      ) : (
        <g transform="translate(82 32)">
          <path
            d="M27 18 C16 4, 2 6, 4 19 C6 30, 18 30, 27 22 Z"
            fill="url(#kittyBowGrad)"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M31 18 C42 4, 56 6, 54 19 C52 30, 40 30, 31 22 Z"
            fill="url(#kittyBowGrad)"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <rect x="23" y="13" width="12" height="14" rx="6" fill="#FFD4E8" stroke="#FFFFFF" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};
