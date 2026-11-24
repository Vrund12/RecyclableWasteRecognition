// components/ResultsPanel.jsx

import PanelTopBar from "./PanelTopBar";
import DetectionItem from "./DetectionItem";

const EMOJI_MAP = {
  "plastic bottle": "🍶",
  "cardboard":      "📦",
  "paper":          "📄",
  "glass bottle":   "🍾",
  "can":            "🥫",
  // add more as your model detects them
};

export default function ResultsPanel({ detections = [] }) {
  return (
    <div
      className="flex flex-col flex-1 min-h-0 rounded-xl overflow-hidden"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border2)",
      }}
    >
      <PanelTopBar
        title={`📋 \u00a0Detection Results — ${detections.length} found`}
        controls={["↓", "⋯"]}
      />

      <div className="flex flex-col gap-1.5 p-3 overflow-y-auto flex-1">
        {detections.length === 0 ? (
          <div                                               // 👈 empty state
            className="flex flex-1 items-center justify-center font-mono-ibm"
            style={{ color: "var(--text3)", fontSize: "0.7rem", letterSpacing: "0.08em" }}
          >
            Waiting for detections...
          </div>
        ) : (
          detections.map((d, i) => (
            <DetectionItem
              key={i}
              em={EMOJI_MAP[d.label.toLowerCase()] ?? "🗑️"}  // 👈 map label to emoji
              name={d.label}                                   // 👈 label → name
              recyclable={d.recyclable}
              conf={Math.round(d.confidence * 100)}           // 👈 0.94 → 94
              delay={`${i * 50}ms`}                           // 👈 stagger animation
            />               
          ))
        )}
      </div>
    </div>
  );
}