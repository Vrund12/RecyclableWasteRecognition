// components/StatCard.jsx

export default function StatCard({ label, icon, value, color, glowColor, barWidth }) {
  return (
    <div
      className="animate-fade-up flex-1 flex flex-col gap-1.5 rounded-xl p-4 relative overflow-hidden"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border2)",
      }}
    >
      {/* Top gradient accent line */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: 2, background: `linear-gradient(90deg, ${color}, transparent)` }}
      />

      {/* Bottom glow wash */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: "40%", background: color, opacity: 0.06 }}
      />

      {/* Left accent bar */}
      <div
        className="absolute top-0 left-0 bottom-0"
        style={{ width: 3, background: color }}
      />

      {/* Label */}
      <span
        className="font-mono-ibm font-semibold tracking-widest uppercase"
        style={{ fontSize: "0.59rem", color }}
      >
        {label}
      </span>

      {/* Icon (decorative, faded) */}
      <span
        className="absolute top-3 right-3"
        style={{ fontSize: "1.4rem", opacity: 0.12 }}
      >
        {icon}
      </span>

      {/* Big number */}
      <span
        className="font-mono-ibm font-bold"
        style={{
          fontSize: "2.2rem",
          lineHeight: 1,
          letterSpacing: "-0.04em",
          color,
          textShadow: `0 0 20px ${glowColor}`,
        }}
      >
        {value}
      </span>

      {/* Progress bar */}
      <div
        className="rounded-full overflow-hidden"
        style={{ width: "100%", height: 3, background: "var(--border)" }}
      >
        <div
          className="h-full rounded-full"
          style={{ width: barWidth, background: color }}
        />
      </div>
    </div>
  );
}