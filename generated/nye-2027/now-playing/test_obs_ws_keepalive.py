#!/usr/bin/env python3
"""Keep-alive helpers: close frames and one-session refresh contract."""
from __future__ import annotations

import json
import struct
import unittest
from pathlib import Path

from obs_ws import ObsWs, _auth_response


class CloseFrameTests(unittest.TestCase):
    def test_close_sends_normal_closure(self):
        sent = []

        class FakeSock:
            def sendall(self, data):
                sent.append(data)

            def close(self):
                sent.append(b"closed")

        ws = ObsWs()
        ws.sock = FakeSock()  # type: ignore[assignment]
        ws.close()
        self.assertTrue(sent)
        frame = sent[0]
        self.assertEqual(frame[0] & 0x0F, 0x8)
        payload_len = frame[1] & 0x7F
        self.assertEqual(payload_len, 2)
        mask = frame[2:6]
        payload = bytes(b ^ mask[i % 4] for i, b in enumerate(frame[6:8]))
        self.assertEqual(struct.unpack("!H", payload)[0], 1000)
        self.assertEqual(sent[-1], b"closed")
        self.assertFalse(ws.connected)

    def test_auth_response_stable(self):
        value = _auth_response("secret", "salt", "challenge")
        self.assertEqual(value, _auth_response("secret", "salt", "challenge"))
        self.assertTrue(value)


class ServerSourceTests(unittest.TestCase):
    def test_refresh_does_not_close_after_each_poll(self):
        src = Path(__file__).with_name("nye_now_playing_server.py").read_text(encoding="utf-8")
        self.assertIn("self._ensure_ws()", src)
        self.assertNotIn("ws.close()", src.split("def refresh", 1)[1].split("def _ensure_ws", 1)[0])
        self.assertIn("time.sleep(1.0)", src)
        self.assertIn("request_queue_size = 256", src)


if __name__ == "__main__":
    unittest.main()
