// components/StartLiveStream.js

import MuxPlayer from "@mux/mux-player-react";

function StartLiveStream({playId}) {
  return (
    <div>
      {/* <button onClick={createStream}>Start Live Stream</button> */}
      {playId && (
        <MuxPlayer
          streamType="live"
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
