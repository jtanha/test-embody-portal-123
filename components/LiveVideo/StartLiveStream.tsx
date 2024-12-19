// components/StartLiveStream.js

import React, { useEffect, useRef, useState } from "react";
import MuxPlayer from "@mux/mux-player-react";
import "./mux.css"

function StartLiveStream({ playId, type, startTimeOffset }) {

  const [canPlay, setCanPlay] = useState(startTimeOffset !== 0);

  useEffect(() => {
    if (startTimeOffset === 0) {
      setCanPlay(false); // Prevent playback
    }
  }, [startTimeOffset]);

  const handleEnded = () => {
    setCanPlay(false); // Stop the video manually on end
  };

  if (!canPlay) {
    return <p>Video playback is not available at this time.</p>;
  }

  return (
    <div>
      {playId &&
        (type === "stream" ? (
          <MuxPlayer
            streamType="live"
            playbackId={playId}
            metadataVideoTitle="Placeholder (optional)"
            metadataViewerUserId="Placeholder (optional)"
            primaryColor="#FFFFFF"
            secondaryColor="#000000"
            autoPlay
          />
        ) : (
          <MuxPlayer
            streamType="on-demand"
            playbackId={playId}
            metadataVideoTitle="Placeholder (optional)"
            metadataViewerUserId="Placeholder (optional)"
            primaryColor="#FFFFFF"
            secondaryColor="#000000"
            startTime={startTimeOffset}
            autoPlay={true}
            className="muxPlayer"
            onEnded={handleEnded}
          />
        ))}
    </div>
  );
}

export default StartLiveStream;
