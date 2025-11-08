export function Logo({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      className={`${className} drop-shadow-sm`}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2f84ff" />
          <stop offset="100%" stopColor="#8bc4ff" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#g)" opacity="0.2" />
      <path d="M10 44 L26 20 L36 34 L54 20" stroke="url(#g)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <animate attributeName="stroke-dasharray" from="0,200" to="200,0" dur="1.6s" repeatCount="indefinite" />
      </path>
      <circle cx="26" cy="20" r="4" fill="#2f84ff">
        <animate attributeName="r" values="4;6;4" dur="1.4s" repeatCount="indefinite" />
      </circle>
      <circle cx="36" cy="34" r="4" fill="#57a3ff">
        <animate attributeName="r" values="4;6;4" dur="1.4s" begin="0.2s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
