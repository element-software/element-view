import type { SVGProps } from "react";

export function LogoMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 48 48"
      {...props}
    >
      <path
        d="M24 3.5 41 10v12.2c0 10.6-6.8 18.5-17 22.3C13.8 40.7 7 32.8 7 22.2V10l17-6.5Z"
        fill="url(#logo-a)"
        stroke="url(#logo-b)"
        strokeWidth="1.5"
      />
      <path
        d="M14.5 19.1a3.6 3.6 0 0 1 3.6-3.6h10.3a3.6 3.6 0 0 1 3.6 3.6v8.4a3.6 3.6 0 0 1-3.6 3.6H18.1a3.6 3.6 0 0 1-3.6-3.6v-8.4Z"
        fill="#09090B"
        stroke="#C4B5FD"
        strokeWidth="1.35"
      />
      <circle cx="23.25" cy="23.3" r="5.25" fill="#8B5CF6" opacity=".26" />
      <circle cx="23.25" cy="23.3" r="3.1" stroke="#FAFAFA" strokeWidth="1.4" />
      <path d="m32 20.4 3.7-2.1v10L32 26.2v-5.8Z" fill="#C4B5FD" />
      <defs>
        <linearGradient id="logo-a" x1="10" x2="39" y1="6" y2="42">
          <stop stopColor="#2E1065" />
          <stop offset="1" stopColor="#13111C" />
        </linearGradient>
        <linearGradient id="logo-b" x1="8" x2="41" y1="7" y2="41">
          <stop stopColor="#C4B5FD" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity=".4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-8 w-8" />
      <span className="font-semibold tracking-[-0.03em] text-white">
        Element View
      </span>
    </span>
  );
}
