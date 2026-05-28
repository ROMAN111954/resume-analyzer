export default function Logo({ size = 38 }: { size?: number }) {
  const id = "logo-grad";
  return (
    <svg width={size} height={size} viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#4338ca" />
        </linearGradient>
      </defs>

      {/* Background rounded square */}
      <rect width="38" height="38" rx="11" fill={`url(#${id})`} />

      {/* Document body */}
      <rect x="9" y="7" width="16" height="20" rx="2.5" fill="white" fillOpacity="0.15" />
      <rect x="9" y="7" width="16" height="20" rx="2.5" stroke="white" strokeOpacity="0.5" strokeWidth="1.2" />

      {/* Folded corner */}
      <path d="M20 7 L25 12 H20 V7Z" fill="white" fillOpacity="0.4" />

      {/* Document lines */}
      <rect x="12" y="15" width="10" height="1.5" rx="0.75" fill="white" fillOpacity="0.85" />
      <rect x="12" y="19" width="7.5" height="1.5" rx="0.75" fill="white" fillOpacity="0.6" />
      <rect x="12" y="23" width="8.5" height="1.5" rx="0.75" fill="white" fillOpacity="0.6" />

      {/* Check badge */}
      <circle cx="28" cy="28" r="7.5" fill="#22c55e" />
      <path
        d="M24.5 28.2 L27.1 30.8 L31.5 25.5"
        stroke="white"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
