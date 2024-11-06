// server/createLiveStream.js
import { StreamChat } from 'stream-chat';

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;
const client = StreamChat.getInstance(apiKey, apiSecret);

export async function createLiveStreamChannel() {
    try {
        // ساخت کانال لایو استریم
        const channel = client.channel('livestream', 'my_live_channel', {
            name: 'Live Stream Channel',
        });

        await channel.create();
        const streamInfo = await channel.getConfig();

        console.log("rtmpUrl:"+streamInfo.rtmp_url, "streamKey:" + streamInfo.stream_key );
        
        
        // استخراج RTMP URL و Stream Key
        return {
            rtmpUrl: streamInfo.rtmp_url,
            streamKey: streamInfo.stream_key,
        };
    } catch (error) {
        console.error("Error creating live stream channel:", error);
    }
}
