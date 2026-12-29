#!/usr/bin/env python3
"""Minimal OBS websocket v5 client. Keeps one identified session open."""
from __future__ import annotations

import base64
import hashlib
import json
import os
import socket
import struct
from pathlib import Path


def load_password(config_path: str) -> tuple[int, str]:
    data = json.loads(Path(config_path).read_text(encoding="utf-8"))
    port = int(data.get("server_port") or 4455)
    password = str(data.get("server_password") or "")
    return port, password


def _auth_response(password: str, salt: str, challenge: str) -> str:
    secret = hashlib.sha256((password + salt).encode("utf-8")).digest()
    secret_b64 = base64.b64encode(secret).decode("ascii")
    auth = hashlib.sha256((secret_b64 + challenge).encode("utf-8")).digest()
    return base64.b64encode(auth).decode("ascii")


class ObsWs:
    def __init__(self, port: int = 4455, password: str = "", timeout: float = 4.0, host: str = "127.0.0.1"):
        self.host = host
        self.port = port
        self.password = password
        self.timeout = timeout
        self.sock: socket.socket | None = None
        self._req = 0

    @property
    def connected(self) -> bool:
        return self.sock is not None

    def connect(self) -> None:
        self.close()
        sock = socket.create_connection((self.host, self.port), timeout=self.timeout)
        sock.settimeout(self.timeout)
        key = base64.b64encode(os.urandom(16)).decode("ascii")
        req = (
            f"GET / HTTP/1.1\r\n"
            f"Host: {self.host}:{self.port}\r\n"
            f"Upgrade: websocket\r\n"
            f"Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            f"Sec-WebSocket-Version: 13\r\n"
            f"\r\n"
        )
        sock.sendall(req.encode("ascii"))
        header = b""
        while b"\r\n\r\n" not in header:
            chunk = sock.recv(4096)
            if not chunk:
                sock.close()
                raise ConnectionError("OBS websocket handshake closed")
            header += chunk
        status = header.split(b"\r\n", 1)[0]
        if b"101" not in status:
            sock.close()
            raise ConnectionError(f"OBS websocket handshake failed: {status!r}")
        self.sock = sock
        hello = self._recv_json()
        if hello.get("op") != 0:
            self.close()
            raise ConnectionError("OBS websocket Hello missing")
        identify = {"op": 1, "d": {"rpcVersion": 1, "eventSubscriptions": 0}}
        auth = (hello.get("d") or {}).get("authentication")
        if auth:
            identify["d"]["authentication"] = _auth_response(
                self.password, auth.get("salt") or "", auth.get("challenge") or ""
            )
        self._send_json(identify)
        identified = self._recv_json()
        if identified.get("op") != 2:
            self.close()
            raise ConnectionError("OBS websocket Identify failed")

    def request(self, request_type: str, request_data: dict | None = None) -> dict:
        if not self.sock:
            raise ConnectionError("OBS websocket is not connected")
        self._req += 1
        req_id = str(self._req)
        self._send_json(
            {
                "op": 6,
                "d": {
                    "requestType": request_type,
                    "requestId": req_id,
                    "requestData": request_data or {},
                },
            }
        )
        while True:
            msg = self._recv_json()
            if msg.get("op") != 7:
                continue
            data = msg.get("d") or {}
            if data.get("requestId") != req_id:
                continue
            status = data.get("requestStatus") or {}
            if not status.get("result"):
                raise RuntimeError(status.get("comment") or request_type)
            return data.get("responseData") or {}

    def close(self) -> None:
        sock = self.sock
        self.sock = None
        if not sock:
            return
        try:
            # Normal close frame so OBS does not log 1006 EOF.
            payload = struct.pack("!H", 1000)
            self._send_frame(0x8, payload, sock=sock)
        except Exception:
            pass
        try:
            sock.close()
        except Exception:
            pass

    def _send_json(self, payload: dict) -> None:
        self._send_frame(0x1, json.dumps(payload).encode("utf-8"))

    def _send_frame(self, opcode: int, payload: bytes, sock: socket.socket | None = None) -> None:
        sock = sock or self.sock
        if sock is None:
            raise ConnectionError("OBS websocket is not connected")
        header = bytearray()
        header.append(0x80 | (opcode & 0x0F))
        mask_bit = 0x80
        n = len(payload)
        if n < 126:
            header.append(mask_bit | n)
        elif n < 65536:
            header.append(mask_bit | 126)
            header.extend(struct.pack("!H", n))
        else:
            header.append(mask_bit | 127)
            header.extend(struct.pack("!Q", n))
        mask = os.urandom(4)
        header.extend(mask)
        masked = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
        sock.sendall(bytes(header) + masked)

    def _recv_json(self) -> dict:
        while True:
            opcode, payload = self._recv_frame()
            if opcode == 0x8:
                raise ConnectionError("OBS websocket closed")
            if opcode == 0x9:
                self._send_frame(0xA, payload)
                continue
            if opcode == 0xA:
                continue
            if opcode in (0x1, 0x2):
                return json.loads(payload.decode("utf-8"))

    def _recv_frame(self) -> tuple[int, bytes]:
        sock = self.sock
        if sock is None:
            raise ConnectionError("OBS websocket is not connected")
        hdr = self._recv_exact(2)
        opcode = hdr[0] & 0x0F
        masked = bool(hdr[1] & 0x80)
        n = hdr[1] & 0x7F
        if n == 126:
            n = struct.unpack("!H", self._recv_exact(2))[0]
        elif n == 127:
            n = struct.unpack("!Q", self._recv_exact(8))[0]
        mask = self._recv_exact(4) if masked else b""
        payload = self._recv_exact(n)
        if masked:
            payload = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
        return opcode, payload

    def _recv_exact(self, n: int) -> bytes:
        sock = self.sock
        if sock is None:
            raise ConnectionError("OBS websocket is not connected")
        buf = b""
        while len(buf) < n:
            chunk = sock.recv(n - len(buf))
            if not chunk:
                raise ConnectionError("OBS websocket EOF")
            buf += chunk
        return buf
