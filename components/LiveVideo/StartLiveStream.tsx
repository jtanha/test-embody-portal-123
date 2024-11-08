// components/StartLiveStream.js

import MuxPlayer from "@mux/mux-player-react";
import { useState } from "react";

function StartLiveStream() {
  const [playbackId, setPlaybackId] = useState("tsauxZs1tAfFYPtq700JmkgFqM6N9OupkqJibf9N02rGM");

  const createStream = async () => {
    const response = await fetch("/api/stream", {
      method: "POST",
    });
    
    // const data: any = await response.json();
    
    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let done = false;
    let result = "";
    
    // Read the stream
    while (!done) {
      const { done: chunkDone, value } = await reader!.read();
      done = chunkDone;
      result += decoder.decode(value, { stream: true });
    }
    
    // Assuming the response body contains JSON
    const data = JSON.parse(result);
    if (data.playbackId) {
      setPlaybackId(data.playbackId);
    }
  };

  return (
    <div>
      {/* <button onClick={createStream}>Start Live Stream</button> */}
      {playbackId && (
        <MuxPlayer
          streamType="live"
          playbackId={playbackId}
          metadataVideoTitle="Placeholder (optional)"
          metadataViewerUserId="Placeholder (optional)"
          primaryColor="#FFFFFF"
          secondaryColor="#000000"
        />
      )}
    </div>
  );
}

export default StartLiveStream;
