// components/StartLiveStream.js

import React, { useEffect, useRef } from "react";
import MuxPlayer from "@mux/mux-player-react";
import "./mux.css"

function StartLiveStream({ playId, type, startTimeOffset }) {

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
          />
        ))}
    </div>
  );
}

export default StartLiveStream;
