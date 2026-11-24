// components/DetectionItem.jsx

export default function DetectionItem({ em, name, recyclable, conf, delay }) {
  const color   = recyclable ? "var(--emerald)" : "var(--orange)";
  const borderC = recyclable ? "#1a3340"         : "#3a2410";
  const badgeBg = recyclable ? "rgba(52,211,153,0.1)"  : "rgba(251,146,60,0.1)";
  const badgeBd = recyclable ? "rgba(52,211,153,0.25)" : "rgba(251,146,60,0.25)";

  return (
    <div
      className="animate-fade-up flex items-center gap-2.5 rounded-lg px-3 py-2 relative overflow-hidden flex-shrink-0"
      style={{
        animationDelay: delay,
        background: "var(--card)",
        border: `1px solid ${borderC}`,
      }}
    >
      {/* Left accent bar */}
      <div
        className="absolute top-0 left-0 bottom-0"
        style={{ width: 3, background: color }}
      />

      {/* Emoji */}
      <span style={{ fontSize: "1.3rem", flexShrink: 0 }}>{em}</span>

      {/* Name + badge */}
      <div className="flex flex-col gap-0.5 flex-1 min-w-0">
        <span
          className="font-semibold truncate"
          style={{ fontSize: "0.76rem", color: "var(--text)" }}
        >
          {name}
        </span>

        <span
          className="inline-flex items-center gap-1 rounded-full w-fit px-1.5 py-0.5 font-mono-ibm font-bold tracking-wider"
          style={{
            fontSize: "0.55rem",
            background: badgeBg,
            color,
            border: `1px solid ${badgeBd}`,
          }}
        >
          {recyclable ? "♻ Recyclable" : "✕ Non-Recyclable"}
        </span>
      </div>

      {/* Confidence number + bar */}
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <span
          className="font-mono-ibm font-bold"
          style={{ fontSize: "0.65rem", color }}
        >
          {conf}%
        </span>
        <div
          className="rounded-full overflow-hidden"
          style={{ width: 56, height: 3, background: "var(--border)" }}
        >
          <div
            className="h-full rounded-full"
            style={{ width: `${conf}%`, background: color }}
          />
        </div>
      </div>
    </div>
  );
}