// components/CameraPanel.jsx
import { useRef, useEffect } from "react";
import { useLiveCamera, useWebSocket } from "../hooks.js";
//import { bboxes } from "../data.js";
import PanelTopBar from "./PanelTopBar";
//import BoundingBox from "./BoundingBox";
//import CornerBrackets from "./CornerBrackets";

export default function CameraPanel({ onDetection }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null)
  const hasCamera = useLiveCamera(videoRef);

  const { sendFrame } = useWebSocket("ws://127.0.0.1:8000/ws/detect", onDetection)

  useEffect(() => {
    if (!hasCamera) return;
    const interval = setInterval(() => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, 320, 240);
      const base64 = canvas.toDataURL("image/jpeg", 0.7).split(",")[1];
      sendFrame(base64);
    }, 300);
    return () => clearInterval(interval);
  }, [hasCamera, sendFrame])

  return (
    <div
      className="flex flex-col rounded-xl overflow-hidden flex-shrink-0"
      style={{
        flex: "0 0 58%",
        background: "var(--surface)",
        border: "1px solid var(--border2)",
      }}
    >
      <PanelTopBar
        title="📷 &nbsp;Live Camera Feed — CAM_01"
        controls={["⊞", "⛶", "⚙"]}
      />

      {/* ── Viewport ── */}
      <div className="flex-1 relative overflow-hidden" style={{ background: "#000" }}>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), " +
              "linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none z-20"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 48%, rgba(0,0,0,0.7) 100%)",
          }}
        />

        {/* Live video element */}
        <video
          ref={videoRef}
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
           style={{ transform: "scaleX(-1)" }} 
        />
        <canvas ref={canvasRef} width={320} height={240} style={{ display: "none" }} />

        {/* Fallback if no camera permission */}
        {!hasCamera && (
          <div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 font-mono-ibm"
            style={{ background: "#000", color: "var(--text3)", fontSize: "0.7rem", letterSpacing: "0.08em" }}
          >
            <span style={{ fontSize: "2.5rem", opacity: 0.3 }}>📷</span>
            <span>CAMERA ACCESS REQUIRED</span>
            <span style={{ fontSize: "0.6rem", opacity: 0.5 }}>Allow permission in your browser</span>
          </div>
        )}

        {/* Bounding boxes */}
        {/* {bboxes.map((b, i) => (
          <BoundingBox key={i} {...b} />
        ))} */}

        {/* Corner decorations */}
        {/* <CornerBrackets /> */}

        {/* FPS / resolution tag */}
        <div
          className="absolute bottom-3 right-3 z-40 font-mono-ibm rounded"
          style={{
            fontSize: "0.56rem",
            color: "var(--cyan)",
            background: "rgba(0,0,0,0.75)",
            border: "1px solid var(--border2)",
            padding: "2px 7px",
          }}
        >
          30 FPS &nbsp;|&nbsp; 1080p
        </div>
      </div>
    </div>
  );
}