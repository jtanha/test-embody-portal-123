// components/StartLiveStream.js

import MuxPlayer from "@mux/mux-player-react";

function StartLiveStream({ playId, type}) {
  return (
    <div>
      {playId && (
        <MuxPlayer
          streamType={type == "stream" ? "live" : "on-demand"}
          playbackId={playId}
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
