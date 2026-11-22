// Lightweight vector illustrations used on service cards.
export function ServiceArt({ variant, className = "" }: { variant: number; className?: string }) {
  const v = variant % 6;
  return (
    <svg viewBox="0 0 200 140" className={className} aria-hidden>
      <defs>
        <radialGradient id={`sp${v}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="white" />
          <stop offset="40%" stopColor="var(--sky-accent)" />
          <stop offset="100%" stopColor="var(--sky-bright)" />
        </radialGradient>
      </defs>
      {v === 0 && (<g>
        <rect x="40" y="18" width="78" height="104" rx="14" fill="white" stroke="var(--sky-accent)" />
        <rect x="50" y="30" width="58" height="44" rx="8" fill="var(--sky-soft)" />
        <circle cx="79" cy="52" r="12" fill={`url(#sp${v})`} />
        <rect x="50" y="82" width="40" height="5" rx="2.5" fill="var(--sky-accent)" />
        <rect x="50" y="92" width="28" height="5" rx="2.5" fill="var(--sky-soft)" />
        <circle cx="140" cy="44" r="18" fill="white" stroke="var(--sky-accent)" />
        <path d="M133 44l5 5 9-10" stroke="var(--sky-bright)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="150" cy="96" r="14" fill={`url(#sp${v})`} />
      </g>)}
      {v === 1 && (<g>
        <rect x="24" y="30" width="120" height="26" rx="13" fill="white" stroke="var(--sky-accent)" />
        <circle cx="42" cy="43" r="6" fill="none" stroke="var(--sky-bright)" strokeWidth="3" />
        <rect x="56" y="40" width="60" height="6" rx="3" fill="var(--sky-soft)" />
        {[0,1,2].map(i => <rect key={i} x="24" y={68 + i*18} width={110 - i*25} height="10" rx="5" fill={i===0 ? "var(--sky-bright)" : "var(--sky-soft)"} />)}
        <circle cx="160" cy="92" r="22" fill={`url(#sp${v})`} />
        <text x="160" y="98" textAnchor="middle" fontSize="16" fontWeight="700" fill="white">#1</text>
      </g>)}
      {v === 2 && (<g>
        <rect x="20" y="20" width="160" height="100" rx="14" fill="white" stroke="var(--sky-accent)" />
        {[30,55,40,75,60,90].map((h,i) => <rect key={i} x={36 + i*22} y={108 - h} width="14" height={h} rx="5" fill={i===5 ? "var(--sky-bright)" : "var(--sky-accent)"} opacity={i===5?1:0.6} />)}
        <path d="M36 70 L80 55 L120 62 L166 28" stroke="var(--sky-deep)" strokeWidth="2.5" fill="none" strokeDasharray="4 4" />
        <circle cx="166" cy="28" r="6" fill="var(--sky-deep)" />
      </g>)}
      {v === 3 && (<g>
        <circle cx="80" cy="70" r="42" fill={`url(#sp${v})`} />
        <rect x="104" y="40" width="70" height="70" rx="18" fill="white" stroke="var(--sky-accent)" transform="rotate(12 139 75)" />
        <text x="140" y="86" textAnchor="middle" fontSize="28" fontWeight="700" fill="var(--sky-deep)" fontFamily="Space Grotesk">Aa</text>
        <circle cx="40" cy="28" r="6" fill="var(--sky-bright)" />
      </g>)}
      {v === 4 && (<g>
        <rect x="18" y="22" width="164" height="96" rx="12" fill="white" stroke="var(--sky-accent)" />
        <rect x="18" y="22" width="164" height="16" rx="12" fill="var(--sky-soft)" />
        <rect x="30" y="50" width="60" height="56" rx="8" fill="var(--sky-ice)" stroke="var(--sky-accent)" />
        <circle cx="60" cy="74" r="12" fill={`url(#sp${v})`} />
        <rect x="102" y="52" width="66" height="7" rx="3.5" fill="var(--sky-deep)" />
        <rect x="102" y="66" width="50" height="5" rx="2.5" fill="var(--sky-accent)" />
        <rect x="102" y="90" width="40" height="14" rx="7" fill="var(--sky-bright)" />
      </g>)}
      {v === 5 && (<g>
        <rect x="34" y="26" width="132" height="88" rx="18" fill="var(--sky-deep)" />
        <circle cx="100" cy="70" r="22" fill="white" opacity=".95" />
        <path d="M94 59 L112 70 L94 81Z" fill="var(--sky-bright)" />
        <rect x="48" y="100" width="104" height="4" rx="2" fill="var(--sky-accent)" opacity=".5" />
        <rect x="48" y="100" width="58" height="4" rx="2" fill="var(--sky)" />
        <circle cx="168" cy="30" r="14" fill={`url(#sp${v})`} />
      </g>)}
    </svg>
  );
}
