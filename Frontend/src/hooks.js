import { useState, useEffect, useCallback, useRef } from "react";

export function useClock() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString("en-IN", { hour12: false })
  );
  useEffect(() => {
    const id = setInterval(
      () => setTime(new Date().toLocaleTimeString("en-IN", { hour12: false })),
      1000
    );
    return () => clearInterval(id);
  }, []);
  return time;
}

export function useSessionTimer() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setS((p) => p + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

export function useLiveCamera(videoRef) {
  const [hasCamera, setHasCamera] = useState(true);
  useEffect(() => {
    navigator.mediaDevices
      ?.getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
          setHasCamera(true);
        }
      })
      .catch(() => setHasCamera(false));
  }, [videoRef]);
  return hasCamera;
}

export function useWebSocket(url, onMessage) {
  const ws = useRef(null);
  const onMessageRef = useRef(onMessage);
  const retryTimeout = useRef(null);
  const destroyed = useRef(false);

  // Keep callback ref up to date
  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    destroyed.current = false;

    function connect() {
      if (destroyed.current) return;

      const socket = new WebSocket(url);
      ws.current = socket;

      socket.onopen = () => console.log("WebSocket connected");

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          onMessageRef.current(data);
        } catch (e) {
          console.warn("Bad JSON from server:", e);
        }
      };

      socket.onerror = (e) => console.error("WebSocket error:", e);

      socket.onclose = () => {
        console.log("WebSocket disconnected — retrying in 2s...");
        if (!destroyed.current) {
          retryTimeout.current = setTimeout(connect, 2000);
        }
      };
    }

    connect();

    return () => {
      destroyed.current = true;
      clearTimeout(retryTimeout.current);
      ws.current?.close();
    };
  }, [url]);

  const sendFrame = useCallback((base64Frame) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(base64Frame);
    }
  }, []);

  return { sendFrame };
}