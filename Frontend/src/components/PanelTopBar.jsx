// components/PanelTopBar.jsx

export default function PanelTopBar({ title, controls = [] }) {
  return (
    <div
      className="flex items-center justify-between px-3 py-1.5 flex-shrink-0"
      style={{
        background: "var(--card)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Title */}
      <div
        className="font-mono-ibm tracking-widest uppercase"
        style={{ fontSize: "0.59rem", color: "var(--text3)" }}
      >
        {title}
      </div>

      {/* Control buttons */}
      <div className="flex gap-1">
        {controls.map((icon, i) => (
          <button
            key={i}
            className="flex items-center justify-center rounded cursor-pointer"
            style={{
              width: 20,
              height: 20,
              border: "1px solid var(--border2)",
              background: "var(--surface)",
              fontSize: 8,
              color: "var(--text3)",
            }}
          >
            {icon}
          </button>
        ))}
      </div>
    </div>
  );
}