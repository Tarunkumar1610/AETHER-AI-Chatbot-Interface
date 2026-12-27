import React from 'react'

export function BrandLogo({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aetherLogoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#aetherLogoGrad)" />
      <path d="M32 14L48 48H40.5L32 30L23.5 48H16L32 14Z" fill="white" />
      <circle cx="32" cy="43" r="4" fill="white" />
    </svg>
  )
}
