# Initial threat-model outline

This is a planning document, not a security guarantee.

Assets include NVR credentials, live and recorded media, device identifiers, event metadata, remote-access keys and exported footage. Relevant attackers include a malicious network peer, compromised relay, stolen phone, vulnerable NVR, malicious dependency and unauthorised household or workplace user.

Primary trust boundaries are phone-to-NVR LAN traffic, phone secure storage, gateway-to-NVR access, remote tunnel traffic, push-notification providers and any future relay or update infrastructure.

Design reviews should consider credential redaction, certificate/key verification, replay resistance, pairing consent, device revocation, rate limiting, least-privilege gateway access, safe update rollback and the metadata visible even when media is encrypted.
