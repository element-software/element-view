import type { Connection } from "./connection";
import { postJson } from "./storage";

function iceGatheringComplete(pc: RTCPeerConnection) {
  return new Promise<void>((resolve) => {
    if (pc.iceGatheringState === "complete") return resolve();
    const done = () => {
      if (pc.iceGatheringState === "complete") resolve();
    };
    pc.addEventListener("icegatheringstatechange", done);
    // LAN host candidates arrive almost instantly; don't wait forever.
    setTimeout(resolve, 2000);
  });
}

/**
 * Opens a receive-only WebRTC session with go2rtc. Only the offer/answer goes
 * through the local proxy; video flows directly from go2rtc to the browser.
 */
export async function openStream(
  video: HTMLVideoElement,
  connection: Connection,
  stream: string,
): Promise<RTCPeerConnection> {
  // No STUN/TURN servers: LAN only, nothing leaves your network.
  const pc = new RTCPeerConnection({ iceServers: [] });
  try {
    pc.addTransceiver("video", { direction: "recvonly" });
    pc.addTransceiver("audio", { direction: "recvonly" });
    const media = new MediaStream();
    pc.addEventListener("track", (event) => {
      media.addTrack(event.track);
      video.srcObject = media;
    });

    await pc.setLocalDescription(await pc.createOffer());
    await iceGatheringComplete(pc);

    const { sdp } = await postJson<{ sdp: string }>("/api/webrtc", {
      connection,
      stream,
      sdp: pc.localDescription?.sdp,
    });
    await pc.setRemoteDescription({ type: "answer", sdp });
    return pc;
  } catch (error) {
    pc.close();
    throw error;
  }
}
