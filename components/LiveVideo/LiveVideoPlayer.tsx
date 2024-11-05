// pages/live-video.js
"use client";

import { useEffect, useRef } from "react";
import io from "socket.io-client";
import videojs from "video.js";
import "video.js/dist/video-js.css";

export default function LiveVideo() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    const socket = io("http://localhost:3001"); // server socket url

    // ُvideo setting
    playerRef.current = videojs(videoRef.current, {
      controls: true,
      autoplay: true,
      preload: "auto",
    });

    socket.on("video-stream", (data) => {
      if (playerRef.current) {
        const blob = new Blob([data], { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        playerRef.current.src({ src: url, type: "video/webm" });
      }
    });

    return () => {
      if (playerRef.current) {
        playerRef.current.dispose();
      }
      socket.disconnect();
    };
  }, []);

  return (
    <div>
      <video ref={videoRef} className="video-js vjs-default-skin" />
    </div>
  );
}
