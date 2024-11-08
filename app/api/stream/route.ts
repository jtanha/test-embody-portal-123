// app/api/createStream/route.js

import Mux from "@mux/mux-node";
import { NextResponse } from 'next/server';

export async function POST(req) {
  const { MUX_TOKEN_ID, MUX_TOKEN_SECRET } = process.env;
  
  
  const muxClient: any = new Mux({
    tokenId: MUX_TOKEN_ID, // This is the default and can be omitted
    tokenSecret: MUX_TOKEN_SECRET, // This is the default and can be omitted
  });
  
  
  
  try {
    // Create a live stream
    const liveStream = await muxClient.video.liveStreams.create({
      playback_policy: ['public'],
      new_asset_settings: { playback_policy: ['public'] },
    });

    console.log("\nstream_key: "+liveStream.stream_key);
    console.log("\nplayback_id: "+liveStream.playback_ids[0].id);

    let res = new Response(
      JSON.stringify({
        streamKey: liveStream.stream_key,
        playbackId: liveStream.playback_ids[0].id,
        status: liveStream.status,
      }),
      {
        status: 201,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return res;
    
  } catch (error) {
    console.error('Error creating stream:', error.message); // Log the error message

    return new NextResponse(
      JSON.stringify({
        error: error.message,
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}
