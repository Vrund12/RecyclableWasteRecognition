// components/Header.jsx
import { useClock, useSessionTimer } from "../hooks";

export default function Header() {
  const clock = useClock();
  const timer = useSessionTimer();

  return (
    <header
      className="flex items-center justify-between px-6 flex-shrink-0 relative"
      style={{
        height: 56,
        background: "var(--surface)",
        borderBottom: "1px solid var(--border2)",
      }}
    >
      {/* Gradient accent line at bottom of header */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-50 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--cyan) 35%, var(--violet) 65%, transparent)",
        }}
      />

      {/* ── Brand ── */}
      <div className="flex items-center gap-3">
        <div
          className="animate-pulse-ring flex items-center justify-center rounded-lg text-lg"
          style={{
            width: 34,
            height: 34,
            background: "var(--cyan-dim)",
            border: "1px solid var(--cyan)",
            boxShadow: "0 0 14px var(--cyan-glow)",
          }}
        >
          ♻️
        </div>
        <div>
          <div
            className="font-mono-ibm font-bold text-lg leading-none"
            style={{ color: "var(--cyan)" }}
          >
            EcoScan
          </div>
          <div
            className="tracking-widest uppercase mt-0.5"
            style={{ fontSize: "0.6rem", color: "var(--text3)" }}
          >
            Recyclable Waste Recognition System
          </div>
        </div>
      </div>

      {/* ── Right controls ── */}
      <div className="flex items-center gap-4">
        {/* LIVE pill */}
        <div
          className="flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-ibm font-bold tracking-widest"
          style={{
            background: "var(--red-glow)",
            border: "1px solid var(--red)",
            color: "var(--red)",
            fontSize: "0.62rem",
          }}
        >
          <span
            className="animate-blink rounded-full"
            style={{ width: 7, height: 7, background: "var(--red)", display: "inline-block" }}
          />
          LIVE
        </div>

        {/* Model info */}
        <div style={{ fontSize: "0.68rem", color: "var(--text2)" }}>
          Model:{" "}
          <span className="font-mono-ibm" style={{ color: "var(--text)" }}>
            YOLOv8-nano
          </span>
        </div>

        {/* Session timer */}
        <div style={{ fontSize: "0.68rem", color: "var(--text2)" }}>
          Session:{" "}
          <span className="font-mono-ibm" style={{ color: "var(--text)" }}>
            {timer}
          </span>
        </div>

        {/* Clock */}
        <div className="font-mono-ibm" style={{ fontSize: "0.7rem", color: "var(--text3)" }}>
          {clock}
        </div>
      </div>
    </header>
  );
}