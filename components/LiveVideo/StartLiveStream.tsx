// components/StartLiveStream.js

import MuxPlayer from "@mux/mux-player-react";
import { useState } from "react";

function StartLiveStream({playId}) {
  const [playbackId, setPlaybackId] = useState(playId);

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
