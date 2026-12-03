# Protocol notes

## RTSP and RTP

RTSP controls a media session; RTP commonly carries the encoded media. RTSP alone does not standardise device discovery, recording search, event metadata or every export operation. Authentication modes, stream paths and playback URL conventions vary.

## ONVIF

- **Profile S** focuses on basic video streaming and device configuration.
- **Profile T** covers more modern streaming, imaging, events and metadata capabilities.
- **Profile G** covers recording configuration, search, replay and retrieval.

Profiles describe conformant feature sets, but real implementations may be partial or contain firmware-specific defects. Element View should probe capabilities and maintain model/firmware evidence rather than assuming a profile badge guarantees every operation.

## Hikvision ISAPI

ISAPI is an HTTP-based interface using XML and related media endpoints. It can expose system information, channels, event streams, recording search, playback and PTZ controls. Available endpoints and response details vary across product ranges and firmware.

## Testing rules

Record manufacturer, model, firmware, channel type, codec, transport, operation and result. Sanitise captures before committing them. A successful live stream does not verify recording playback, export, events, PTZ or audio.
