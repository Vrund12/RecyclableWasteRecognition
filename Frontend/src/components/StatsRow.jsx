// components/StatsRow.jsx
import StatCard from "./StatCard";

export default function StatsRow({ detections = [] }) {
  const total        = detections.length;
  const recyclable   = detections.filter((d) => d.recyclable).length;
  const nonRecyclable = total - recyclable;

  const stats = [
    {
      label:     "Total Detected",
      icon:      "🔍",
      value:     total,
      color:     "var(--violet)",
      glowColor: "var(--violet-glow)",
      barWidth:  "100%",
    },
    {
      label:     "Recyclable",
      icon:      "♻️",
      value:     recyclable,
      color:     "var(--emerald)",
      glowColor: "var(--emerald-glow)",
      barWidth:  total > 0 ? `${(recyclable / total) * 100}%` : "0%",
    },
    {
      label:     "Non-Recyclable",
      icon:      "🚫",
      value:     nonRecyclable,
      color:     "var(--orange)",
      glowColor: "var(--orange-glow)",
       barWidth:  total > 0 ? `${(nonRecyclable / total) * 100}%` : "0%",
    },
  ];

  return (
    <div className="flex gap-2.5 flex-shrink-0" style={{ height: 110 }}>
      {stats.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </div>
  );
}