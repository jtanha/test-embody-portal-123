import Mux from "@mux/mux-node";
import { NextResponse } from "next/server";

const muxClient = new Mux({
  tokenId: process.env.MUX_TOKEN_ID,
  tokenSecret: process.env.MUX_TOKEN_SECRET,
});

export async function POST(req) {
  try {
    const reader = req.body?.getReader();

    if (!reader) {
      return NextResponse.json({ error: "ReadableStream not supported or no body found." }, { status: 400 });
    }

    const decoder = new TextDecoder("utf-8");
    let receivedData = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      receivedData += decoder.decode(value, { stream: true });
    }

    const parsedData = JSON.parse(receivedData);
    const { id } = parsedData;

    console.log(id);
    

    if (!id) {
      return NextResponse.json({ error: "URL is required." }, { status: 400 });
    }

    const asset = await muxClient.video.uploads.retrieve(id)

    if (!asset) {
      return NextResponse.json({ error: "Playback ID not found." }, { status: 500 });
    }

    return NextResponse.json({ asset_id: asset.asset_id });
  } catch (error) {
    console.error("Error creating video asset:", error);
    return NextResponse.json({ error: "Failed to create video asset." }, { status: 500 });
  }
}
