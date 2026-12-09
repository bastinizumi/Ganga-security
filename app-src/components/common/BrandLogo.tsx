import React from 'react';

interface BrandLogoProps {
  className?: string;
  emblemOnly?: boolean;
}

/**
 * Exact Ganga Security Services Vector Logo (guard visor silhouette + twin diagonal slashes;
 * strictly excludes "100% SAFETY GUARANTEED").
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', emblemOnly = false }) => {
  const gradBlueId = emblemOnly ? 'gangaBlueEmb' : 'gangaBlueFull';
  const gradShieldId = emblemOnly ? 'gangaShieldEmb' : 'gangaShieldFull';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={emblemOnly ? '271 0 248 184' : '0 0 520 184'}
      className={className}
      role="img"
      aria-label="Ganga Security Services"
    >
      <defs>
        <linearGradient id={gradBlueId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0E8FC6" />
          <stop offset="100%" stopColor="#0C96D2" />
        </linearGradient>
        <linearGradient id={gradShieldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0564AA" />
          <stop offset="100%" stopColor="#035494" />
        </linearGradient>
      </defs>

      {!emblemOnly && (
        <>
          <g fill={`url(#${gradBlueId})`}>
            <path d="M 52.16 51.08 V 61 H 19.04 Q 16 61, 16 64.04 V 82.6 Q 16 85.64, 19.04 85.64 H 42.24 V 73.48 H 52.16 V 95.56 H 16.96 Q 6.08 95.56, 6.08 84.68 V 61.96 Q 6.08 51.08, 16.96 51.08 Z" />
            <path d="M 60 95.56 L 77.52 53.48 Q 83.12 50.12, 88.72 53.48 L 106.24 95.56 H 95.2 L 83.12 62.6 L 71.04 95.56 Z" />
            <path d="M 113.6 95.56 V 51.08 H 123.36 L 151.04 80.84 V 51.08 H 160.8 V 95.56 H 151.04 L 123.36 65.8 V 95.56 Z" />
            <path d="M 215.2 51.08 V 61 H 181.92 Q 178.88 61, 178.88 64.04 V 82.6 Q 178.88 85.64, 181.92 85.64 H 205.28 V 73.48 H 215.2 V 95.56 H 179.84 Q 168.96 95.56, 168.96 84.68 V 61.96 Q 168.96 51.08, 179.84 51.08 Z" />
            <path d="M 223.04 95.56 L 240.96 53.48 Q 246.56 50.12, 252.16 53.48 L 270.08 95.56 H 259.04 L 246.56 62.6 L 234.08 95.56 Z" />
          </g>
          <text
            x="6.08"
            y="125.48"
            textLength="264.00"
            lengthAdjust="spacingAndGlyphs"
            fill="#3E4147"
            fontFamily="'Courier New', Courier, 'Liberation Mono', monospace"
            fontSize="19"
            fontWeight="700"
            wordSpacing="-3"
          >
            SECURITY SERVICES
          </text>
        </>
      )}

      <g fill={`url(#${gradShieldId})`}>
        <path d="M 284.93 2.5 H 431.2 L 332 181.16 H 274.72 C 280.16 173.16, 287.36 161.16, 290.56 150.12 H 311.84 C 316.64 149.96, 319.52 146.6, 321.76 140.52 C 324.48 133.8, 326.24 127.56, 327.52 121.96 C 328.32 119.08, 329.28 116.84, 330.88 115.72 C 334.4 114.6, 338.88 113.64, 338.72 111.56 C 338.4 109.32, 333.76 99.56, 331.84 91.56 C 331.44 83.56, 331.44 73.96, 331.44 68.52 L 364.96 67.48 C 355.68 61.32, 344.48 55.88, 336.16 52.68 C 334.4 38.76, 328.16 26.44, 317.28 18.28 C 307.68 11.24, 296.48 5.32, 284.93 2.5 Z" />
        <polygon points="445.76 2.5 466.24 2.5 367.52 181.16 347.28 181.16" />
        <polygon points="480.64 2.5 515.28 2.5 416.32 181.16 382.08 181.16" />
      </g>
      <path
        d="M 300 69.08 C 309.28 68.28, 321.6 68.12, 332 68.12 V 70.68 C 321.76 70.52, 309.6 69.96, 300 69.08 Z"
        fill="#223E56"
      />
      <path
        d="M 313.76 77.4 C 318.24 76.76, 323.36 76.76, 326.24 77.4 C 324.8 81.08, 319.68 81.72, 316.32 79.48 C 315.04 78.52, 314.24 77.88, 313.76 77.4 Z"
        fill="#2E3840"
      />
    </svg>
  );
};
