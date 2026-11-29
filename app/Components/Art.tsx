// components/Art.tsx
// Built-in demo illustrations (inline SVG) - no external images needed.
// Replace with real product photos later, e.g. <Image src="/products/x.png" ... />

export type ArtType =
  | "inverter" | "battery" | "breaker" | "panel" | "drill"
  | "protector" | "cable" | "controller" | "structure" | "accessories";

const shapes: Record<ArtType, React.ReactNode> = {
  inverter: (
    <>
      <rect x="55" y="25" width="90" height="150" rx="10" fill="#fff" stroke="#c9d3e3" strokeWidth="3" />
      <rect x="70" y="42" width="60" height="30" rx="4" fill="#12305f" />
      <circle cx="82" cy="90" r="4" fill="#22c55e" />
      <circle cx="96" cy="90" r="4" fill="#f5a800" />
      <rect x="70" y="150" width="60" height="8" rx="3" fill="#c9d3e3" />
    </>
  ),
  battery: (
    <>
      <rect x="25" y="50" width="150" height="100" rx="8" fill="#1b2433" />
      <rect x="45" y="40" width="22" height="12" rx="2" fill="#f5a800" />
      <rect x="133" y="40" width="22" height="12" rx="2" fill="#f5a800" />
      <text x="100" y="108" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">LiFePO4</text>
      <rect x="40" y="122" width="120" height="6" rx="3" fill="#22c55e" />
    </>
  ),
  breaker: (
    <>
      <rect x="62" y="20" width="76" height="160" rx="8" fill="#f1f4f9" stroke="#c9d3e3" strokeWidth="3" />
      <rect x="82" y="45" width="36" height="55" rx="5" fill="#2b3a55" />
      <rect x="88" y="52" width="24" height="22" rx="3" fill="#f5a800" />
      <rect x="72" y="125" width="56" height="8" rx="3" fill="#c9d3e3" />
      <rect x="72" y="142" width="56" height="8" rx="3" fill="#c9d3e3" />
    </>
  ),
  panel: (
    <>
      <g transform="skewX(-12) translate(32 0)">
        <rect x="30" y="30" width="125" height="140" rx="4" fill="#12449c" stroke="#d7e2f5" strokeWidth="5" />
        {[60, 90, 120, 150].map((x) => <line key={x} x1={x} y1="30" x2={x} y2="170" stroke="#5f8fd9" strokeWidth="2" />)}
        {[65, 100, 135].map((y) => <line key={y} x1="30" y1={y} x2="155" y2={y} stroke="#5f8fd9" strokeWidth="2" />)}
      </g>
    </>
  ),
  drill: (
    <>
      <rect x="40" y="55" width="105" height="42" rx="12" fill="#f5b800" />
      <rect x="140" y="64" width="38" height="24" rx="4" fill="#3a3f4a" />
      <rect x="62" y="92" width="38" height="75" rx="8" fill="#2b2f38" />
      <rect x="55" y="150" width="52" height="24" rx="6" fill="#f5b800" />
      <circle cx="75" cy="76" r="8" fill="#3a3f4a" />
    </>
  ),
  protector: (
    <>
      <rect x="55" y="35" width="90" height="130" rx="10" fill="#f1f4f9" stroke="#c9d3e3" strokeWidth="3" />
      <rect x="70" y="52" width="60" height="34" rx="4" fill="#1b2433" />
      <text x="100" y="77" textAnchor="middle" fontSize="22" fontWeight="800" fill="#ef4444" fontFamily="monospace">230</text>
      <circle cx="80" cy="115" r="7" fill="#c9d3e3" />
      <circle cx="120" cy="115" r="7" fill="#c9d3e3" />
      <rect x="75" y="138" width="50" height="8" rx="3" fill="#c9d3e3" />
    </>
  ),
  cable: (
    <>
      <circle cx="78" cy="105" r="48" fill="none" stroke="#dc2626" strokeWidth="16" />
      <circle cx="78" cy="105" r="22" fill="none" stroke="#dc2626" strokeWidth="10" />
      <circle cx="125" cy="100" r="42" fill="none" stroke="#1b2433" strokeWidth="14" />
      <circle cx="125" cy="100" r="18" fill="none" stroke="#1b2433" strokeWidth="9" />
    </>
  ),
  controller: (
    <>
      <rect x="35" y="40" width="130" height="120" rx="10" fill="#1b2433" />
      <rect x="52" y="56" width="60" height="38" rx="4" fill="#3b82f6" />
      <circle cx="140" cy="72" r="9" fill="#f5a800" />
      <circle cx="140" cy="102" r="9" fill="#22c55e" />
      <rect x="52" y="118" width="96" height="10" rx="3" fill="#3a4559" />
      <rect x="52" y="136" width="96" height="10" rx="3" fill="#3a4559" />
    </>
  ),
  structure: (
    <>
      <rect x="25" y="150" width="150" height="10" rx="3" fill="#9aa5b5" />
      <rect x="25" y="105" width="150" height="10" rx="3" fill="#b7c0cd" />
      <rect x="40" y="105" width="10" height="55" fill="#9aa5b5" />
      <rect x="150" y="105" width="10" height="55" fill="#9aa5b5" />
      <path d="M40 105 L160 60" stroke="#9aa5b5" strokeWidth="10" strokeLinecap="round" />
    </>
  ),
  accessories: (
    <>
      <rect x="35" y="60" width="50" height="22" rx="5" fill="#1b2433" />
      <rect x="85" y="66" width="36" height="10" fill="#f5a800" />
      <rect x="35" y="105" width="50" height="22" rx="5" fill="#dc2626" />
      <rect x="85" y="111" width="36" height="10" fill="#f5a800" />
      <rect x="125" y="80" width="40" height="50" rx="6" fill="#9aa5b5" />
    </>
  ),
};

export default function Art({ type, label }: { type: ArtType; label?: string }) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={label ?? type} style={{ width: "100%", height: "100%" }}>
      {shapes[type]}
    </svg>
  );
}