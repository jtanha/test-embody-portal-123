import Mux from "@mux/mux-node";
import { NextResponse } from "next/server";

const muxClient = new Mux({
  tokenId: process.env.MUX_TOKEN_ID,
  tokenSecret: process.env.MUX_TOKEN_SECRET,
});

export async function POST(req) {
  try {
    const directUpload = await muxClient.video.uploads.create({
      cors_origin: "*",
      new_asset_settings: {
        playback_policy: ["public"],
      },
    });

    console.log(directUpload);
    

    return NextResponse.json({ ...directUpload });
  } catch (error) {
    console.error("Error creating upload URL:", error);
    return NextResponse.json({ error: "Failed to create upload URL" }, { status: 500 });
  }
}
