// App.jsx
import { useState } from "react";  
import "./index.css";
import Header from "./components/Header";
import CameraPanel from "./components/CameraPanel";
import ResultsPanel from "./components/ResultsPanel";
import StatsRow from "./components/StatsRow";

export default function App() {
   const [detections, setDetections] = useState([])
  return (
   
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: "var(--bg)", color: "var(--text)", fontFamily: "'Syne', sans-serif" }}
    >
      {/* ── 1. Top navigation bar ── */}
      <Header />

      {/* ── 2. Main content area ── */}
      <main className="flex flex-col flex-1 gap-2.5 p-3 overflow-hidden">

        {/* Single row: camera on the left, right column on the right */}
        <div className="flex gap-2.5 flex-1 min-h-0">

          {/* ── 2a. Camera live feed (58% width) ── */}
          <CameraPanel onDetection={(data) => setDetections(data.detections)}/>

          {/* ── 2b. Right column: results list + stat cards ── */}
          <div className="flex flex-col flex-1 gap-2.5 min-h-0">

            {/* Scrollable detection results */}
            <ResultsPanel detections={detections} />

            {/* Fixed-height stat summary cards */}
             <StatsRow detections={detections} />

          </div>
        </div>
      </main>
    </div>
  );
}