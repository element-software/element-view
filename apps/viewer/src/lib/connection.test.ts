import assert from "node:assert/strict";
import { test } from "node:test";
import { isValidStream, parseConnection } from "./connection.ts";

test("accepts LAN addresses and normalises to the origin", () => {
  for (const url of [
    "http://192.168.1.10:1984",
    "http://10.0.0.5:5000/some/path",
    "http://172.20.1.1:1984",
    "http://127.0.0.1:1984",
    "http://localhost:5000",
    "http://frigate.local:5000",
    "https://nvr.home.arpa",
    "http://[::1]:1984",
    "http://[fd12:3456::1]:1984",
  ]) {
    const c = parseConnection({ type: "go2rtc", url });
    assert.ok(c, url);
    assert.equal(c.url, new URL(url).origin);
  }
});

test("rejects public hosts, other schemes and bad input", () => {
  for (const input of [
    { type: "go2rtc", url: "http://example.com" },
    { type: "go2rtc", url: "http://8.8.8.8" },
    { type: "go2rtc", url: "http://172.32.0.1" },
    { type: "go2rtc", url: "http://192.168.1.300" },
    { type: "go2rtc", url: "file:///etc/passwd" },
    { type: "go2rtc", url: "http://user:pass@192.168.1.10" },
    { type: "go2rtc", url: "http://evil.com#.local" },
    { type: "go2rtc", url: "not a url" },
    { type: "blueiris", url: "http://192.168.1.10" },
    { type: "frigate" },
    { type: "frigate", url: "http://192.168.1.10", password: 123 },
    null,
    "http://192.168.1.10",
  ]) {
    assert.equal(parseConnection(input), null, JSON.stringify(input));
  }
});

test("keeps credentials when given", () => {
  const c = parseConnection({
    type: "frigate",
    url: "http://192.168.1.10:8971",
    username: "admin",
    password: "secret",
  });
  assert.deepEqual(c, {
    type: "frigate",
    url: "http://192.168.1.10:8971",
    username: "admin",
    password: "secret",
  });
});

test("stream names", () => {
  assert.ok(isValidStream("front_door"));
  assert.ok(isValidStream("garage-cam.sub"));
  assert.ok(!isValidStream("../api/config"));
  assert.ok(!isValidStream("a?b=c"));
  assert.ok(!isValidStream(""));
});
