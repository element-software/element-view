# Future application architecture

This document describes the intended direction. Today the repository contains the marketing website and an experimental web viewer.

## Web viewer (experimental)

```text
Browser ──(API + WebRTC offer/answer)──▶ local Next.js server ──▶ Frigate / go2rtc
   ▲                                                                    │
   └────────────────── WebRTC media, direct on the LAN ─────────────────┘
```

- `apps/viewer` runs on a machine on the user's network. Its route handlers (`/api/cameras`, `/api/webrtc`) are stateless pass-throughs, needed because Frigate and go2rtc don't send CORS headers.
- Connection details live only in browser storage and are sent with each request. The server validates them (local network hosts only, same-origin JSON requests only) and never stores or logs them.
- WebRTC uses no ICE servers, so media stays on the LAN.
- go2rtc is the first media path because it already converts RTSP from NVRs and cameras into browser-playable WebRTC.

## System shape

```text
Expo / React Native client
  ├─ application UI and playback state
  ├─ secure credential store
  ├─ media pipeline and hardware decoder bridge
  └─ adapter contract
       ├─ Hikvision / HiLook adapter
       ├─ ANNKE adapter
       ├─ ONVIF adapter
       └─ future manufacturer adapters
                  │
        local LAN │ optional encrypted tunnel
                  ▼
               NVRs / cameras
                  ▲
                  │
       optional self-hosted gateway
```

## React Native and Expo client

The proposed mobile application is a TypeScript monorepo package using React Native and Expo where Expo does not prevent access to native media capabilities. Platform-specific native modules may be required for efficient H.264/H.265 decoding, low-latency rendering, background notification handling and secure key storage.

The UI should consume domain interfaces rather than manufacturer responses. Suggested boundaries are `devices`, `live`, `recordings`, `events`, `ptz`, `audio`, `export` and `remote`. TanStack Query or an equivalent cache can manage request state, while time-sensitive playback state should remain in a dedicated media controller rather than general React component state.

Credentials belong in iOS Keychain and Android Keystore-backed secure storage. Logs and crash reports must redact credentials, stream URLs, local addresses and device identifiers. No analytics or crash provider is assumed by default.

## Manufacturer adapter contract

Each adapter should expose capability discovery and narrow typed methods:

- authenticate and report an actionable error category;
- list devices, channels and stream profiles;
- create live-stream descriptors;
- search recording segments by channel and time range;
- open recorded playback and export paths;
- subscribe to normalised motion/person/vehicle events;
- expose PTZ, audio and other optional capabilities only when discovered.

Adapters translate manufacturer-specific identifiers, timestamps and errors into shared domain types. UI code must not parse ISAPI XML, ONVIF SOAP or vendor JSON directly. Test fixtures must be scrubbed of secrets and identifying values.

## NVR playback protocols

Live video is likely to begin with RTSP/RTP. Existing-recording playback is more varied: ONVIF Profile G, Hikvision ISAPI search and playback endpoints, vendor RTSP playback URLs and HTTP export endpoints may all be involved.

The media layer should separate:

1. recording search and segment normalisation;
2. transport session creation;
3. depacketisation and demuxing;
4. platform hardware decoding;
5. clock, seek and timeline coordination;
6. export/remux without unnecessary transcoding where safe.

H.265 support depends on the device, stream profile, platform decoder and container/transport combination. Compatibility must therefore be recorded per tested path, not just per NVR brand.

See `docs/protocols.md` for protocol responsibilities.

## Optional remote-connectivity gateway

The planned gateway is optional and self-hostable. Local operation must not depend on it. A gateway should have no default access to more cameras or networks than necessary and should keep long-term user secrets out of any central Element View service.

The design should include:

- explicit QR pairing with short-lived, single-use material;
- mutual device authentication and key rotation;
- end-to-end encrypted application traffic where relay infrastructure cannot inspect credentials or footage;
- outbound gateway connections to avoid routine port forwarding;
- rate limits, replay resistance and revocation;
- notification payload minimisation;
- a documented threat model and recoverable upgrade process.

The relay, discovery and push-notification roles should remain separable so a hosted convenience service does not become mandatory architecture.

## Website

The current Next.js website is statically optimised apart from the optional beta API route. Brand configuration lives in `src/config/site.ts`. Beta collection fails closed unless an HTTPS provider is configured. The app contains no analytics or advertising scripts and sets no application cookies.
