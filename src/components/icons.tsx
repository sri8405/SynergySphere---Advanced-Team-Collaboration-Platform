import type { SVGProps } from 'react';

export function SynergySphereLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--accent))' }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--primary))' }} />
        </linearGradient>
      </defs>
      <path d="M12 2a10 10 0 1 0 10 10" stroke="url(#logoGradient)" />
      <path d="M12 12a5 5 0 1 0 5 5" stroke="url(#logoGradient)" strokeDasharray="1 3" />
       <path d="M22 12a10 10 0 0 0-10-10" stroke="url(#logoGradient)" strokeDasharray="1 3" />
    </svg>
  );
}
