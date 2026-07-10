/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  textSize?: string;
  iconSize?: number;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showText = true,
  textSize = 'text-xl md:text-2xl',
  iconSize = 48,
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${className}`}>
      {/* Custom SVG Braid Logo strictly following the color and style from the uploaded logo image */}
      <svg
        width={iconSize}
        height={iconSize * 1.3}
        viewBox="0 0 100 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 hover:scale-105"
      >
        {/* Outer braid pill background structure */}
        <path
          d="M50 5C28 5 20 25 20 65C20 105 28 125 50 125C72 125 80 105 80 65C80 25 72 5 50 5Z"
          fill="#FAF5F0"
          stroke="#4E2A10"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Individual braided segments interlocking vertically */}
        {/* Underlay orange glow fill */}
        <path
          d="M50 8C32 8 23 25 23 65C23 105 32 122 50 122C68 122 77 105 77 65C77 25 68 8 50 8Z"
          fill="#F7A335"
        />

        {/* Braided overlaps - drawn using elegant vector paths with chocolate brown stroke (#4E2A10) */}
        {/* Loop 1 - Top Left */}
        <path
          d="M50 8C33 13 23 28 23 48C23 60 30 65 42 62C55 58 52 24 50 8Z"
          fill="#FCAE49"
          stroke="#4E2A10"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        
        {/* Loop 1 - Top Right (mirrored and overlapping) */}
        <path
          d="M50 8C67 13 77 28 77 48C77 60 70 65 58 62C45 58 48 24 50 8Z"
          fill="#F79B1E"
          stroke="#4E2A10"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Loop 2 - Middle Left */}
        <path
          d="M23 45C23 68 33 78 50 88C55 78 53 58 41 55C29 52 23 42 23 45Z"
          fill="#F29311"
          stroke="#4E2A10"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Loop 2 - Middle Right */}
        <path
          d="M77 45C77 68 67 78 50 88C45 78 47 58 59 55C71 52 77 42 77 45Z"
          fill="#E78205"
          stroke="#4E2A10"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Loop 3 - Lower Left */}
        <path
          d="M25 70C25 95 38 115 50 122C52 110 49 90 40 85C31 80 25 70 25 70Z"
          fill="#E78205"
          stroke="#4E2A10"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Loop 3 - Lower Right */}
        <path
          d="M75 70C75 95 62 115 50 122C48 110 51 90 60 85C69 80 75 70 75 70Z"
          fill="#D47300"
          stroke="#4E2A10"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Braid inner central curves and definition lines */}
        <path
          d="M50 8C50 45 42 70 50 122"
          stroke="#4E2A10"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        <path
          d="M24 60C38 68 62 68 76 60"
          stroke="#4E2A10"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        <path
          d="M28 85C40 92 60 92 72 85"
          stroke="#4E2A10"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path
          d="M36 32C45 38 55 38 64 32"
          stroke="#4E2A10"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <span
          className={`font-serif mt-2 font-semibold tracking-[0.25em] text-brand-brown ${textSize}`}
          style={{ fontFamily: '"Playfair Display", "Georgia", serif' }}
        >
          GOLDILOCKS
        </span>
      )}
    </div>
  );
};
