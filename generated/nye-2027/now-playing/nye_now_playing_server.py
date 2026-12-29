#!/usr/bin/env python3
"""Local now-playing feed for the NYE song pill. Does not touch OBS playback."""
from __future__ import annotations

import argparse
import json
import socket
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote

from obs_ws import ObsWs, load_password

SHOW_MUSIC = "Show Music"
BEGINNING_MUSIC = "Beginning Soon Music"
INVITATION = "A Simple Invitation Christmas Day Release"
PLAYING = {"OBS_MEDIA_STATE_PLAYING", "OBS_MEDIA_STATE_OPENING", "OBS_MEDIA_STATE_BUFFERING"}


def machine_name() -> str:
    host = socket.gethostname().lower()
    if "coco" in host:
        return "coco"
    return "captain"


def parse_ts(value: str) -> float:
    parts = [float(x) for x in value.split(":")]
    if len(parts) == 3:
        return parts[0] * 3600 + parts[1] * 60 + parts[2]
    if len(parts) == 2:
        return parts[0] * 60 + parts[1]
    return parts[0]


def load_playlist(path: Path) -> list[tuple[float, float, str]]:
    tracks = []
    for line in path.read_text(encoding="utf-8").splitlines():
        bits = line.split()
        if len(bits) < 4 or not bits[0].isdigit():
            continue
        start = parse_ts(bits[1])
        dur = parse_ts(bits[2])
        raw = " ".join(bits[3:])
        tracks.append((start, dur, raw))
    if not tracks:
        raise SystemExit(f"no tracks in {path}")
    return tracks


def clean_title(raw: str) -> str:
    name = Path(raw).stem
    if name.endswith(" (1)"):
        name = name[: -len(" (1)")]
    if " - " in name and name[:2].isdigit():
        name = name.split(" - ")[-1]
    return name


def tag_for(title: str) -> str:
    if title.lower().startswith("a simple invitation"):
        return "New Single"
    return "Unreleased Preview"


class Feed:
    def __init__(self, playlist: Path, obs_config: Path):
        self.playlist = load_playlist(playlist)
        self.total = self.playlist[-1][0] + self.playlist[-1][1]
        self.obs_config = obs_config
        self.lock = threading.Lock()
        self.machine = machine_name()
        self.ws: ObsWs | None = None
        self.state = {
            "title": "Now Playing",
            "tag": "Unreleased Preview",
            "artist": "FrequentSuspicion · Greg Granger",
            "source": "",
            "ok": False,
            "scene": "",
            "machine": self.machine,
            "position": None,
            "duration": None,
        }

    def snapshot(self) -> dict:
        with self.lock:
            return dict(self.state)

    def loop(self) -> None:
        while True:
            try:
                self.refresh()
            except Exception:
                self._drop_ws()
            time.sleep(1.0)

    def refresh(self) -> None:
        ws = self._ensure_ws()
        invitation = self._media(ws, INVITATION)
        show = self._media(ws, SHOW_MUSIC)
        beginning = self._media(ws, BEGINNING_MUSIC)
        scene = self._scene(ws)

        title = None
        source = ""
        position = None
        duration = None
        if invitation and invitation.get("mediaState") in PLAYING:
            title = "A Simple Invitation"
            source = INVITATION
            position, duration = self._media_clock(invitation)
        elif show and show.get("mediaState") in PLAYING:
            cursor_ms = float(show.get("mediaCursor") or 0)
            title, position, duration = self._track_at(cursor_ms / 1000.0)
            source = SHOW_MUSIC
        elif beginning and beginning.get("mediaState") in PLAYING:
            title = "Beginning Soon"
            source = BEGINNING_MUSIC
            position, duration = self._media_clock(beginning)

        with self.lock:
            current = dict(self.state)
            current["scene"] = scene or current.get("scene") or ""
            current["machine"] = self.machine
            if title:
                current["title"] = title
                current["tag"] = tag_for(title) if source != BEGINNING_MUSIC else "Show Open"
                current["artist"] = "FrequentSuspicion · Greg Granger"
                current["source"] = source
                current["ok"] = True
                current["position"] = position
                current["duration"] = duration
            else:
                current["position"] = None
                current["duration"] = None
            self.state = current

    def _ensure_ws(self) -> ObsWs:
        if self.ws and self.ws.connected:
            return self.ws
        port, password = load_password(str(self.obs_config))
        ws = ObsWs(port=port, password=password, timeout=4.0)
        ws.connect()
        self.ws = ws
        return ws

    def _drop_ws(self) -> None:
        ws = self.ws
        self.ws = None
        if ws:
            try:
                ws.close()
            except Exception:
                pass

    def _media(self, ws: ObsWs, name: str) -> dict | None:
        try:
            return ws.request("GetMediaInputStatus", {"inputName": name})
        except (ConnectionError, OSError, TimeoutError):
            self._drop_ws()
            return None
        except Exception:
            return None

    def _scene(self, ws: ObsWs) -> str:
        try:
            data = ws.request("GetCurrentProgramScene", {})
        except (ConnectionError, OSError, TimeoutError):
            self._drop_ws()
            return ""
        except Exception:
            return ""
        return data.get("currentProgramSceneName") or data.get("sceneName") or ""

    def _media_clock(self, status: dict) -> tuple[float | None, float | None]:
        cursor = status.get("mediaCursor")
        length = status.get("mediaDuration")
        position = None if cursor is None else max(0.0, float(cursor) / 1000.0)
        duration = None
        if length is not None and float(length) > 0:
            duration = float(length) / 1000.0
        return position, duration

    def _track_at(self, seconds: float) -> tuple[str, float, float]:
        t = seconds % self.total if self.total else seconds
        for start, dur, raw in self.playlist:
            if start <= t < start + dur:
                return clean_title(raw), t - start, dur
        start, dur, raw = self.playlist[-1]
        return clean_title(raw), max(0.0, t - start), dur


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", required=True)
    ap.add_argument("--playlist", required=True)
    ap.add_argument("--obs-config", required=True)
    ap.add_argument("--bind", default="127.0.0.1")
    ap.add_argument("--port", type=int, default=18765)
    args = ap.parse_args()

    root = Path(args.root).resolve()
    feed = Feed(Path(args.playlist), Path(args.obs_config))
    threading.Thread(target=feed.loop, daemon=True).start()

    class Handler(SimpleHTTPRequestHandler):
        def __init__(self, *a, **k):
            super().__init__(*a, directory=str(root), **k)

        def log_message(self, fmt, *log_args):
            return

        def do_GET(self):
            path = unquote(self.path.split("?", 1)[0])
            if path in ("/now-playing", "/now-playing.json"):
                body = json.dumps(feed.snapshot()).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Cache-Control", "no-store")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
                return
            return super().do_GET()

    httpd = ThreadingHTTPServer((args.bind, args.port), Handler)
    # Default backlog of 5 drops concurrent OBS browser-source image requests.
    httpd.request_queue_size = 256
    httpd.serve_forever()


if __name__ == "__main__":
    main()
