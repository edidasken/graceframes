#!/bin/bash
# Install the NYE now-playing server in a persistent folder with launchd KeepAlive.
# Does not restart OBS, music, outkast-relay, or the stream.
set -euo pipefail

ROOT_DIR="${1:-}"
if [[ -z "$ROOT_DIR" ]]; then
  if [[ -d /Users/fs/OBS-Show/nye-2027 ]]; then
    ROOT_DIR=/Users/fs/OBS-Show/nye-2027
  elif [[ -d /Users/greg.granger/OBS-Show/nye-2027 ]]; then
    ROOT_DIR=/Users/greg.granger/OBS-Show/nye-2027
  else
    echo "OBS-Show/nye-2027 not found" >&2
    exit 1
  fi
fi

USER_HOME="$(dirname "$(dirname "$ROOT_DIR")")"
if [[ "$ROOT_DIR" == /Users/fs/* ]]; then
  OBS_CONFIG="/Users/fs/Library/Application Support/obs-studio/plugin_config/obs-websocket/config.json"
  PLAYLIST="/Users/fs/OBS-Show/saved-shows/x-family-failure-midnight-preview/media/midnight-unique-unreleased/playlist-order.txt"
  LAUNCH_DIR="/Users/fs/Library/LaunchAgents"
else
  OBS_CONFIG="/Users/greg.granger/Library/Application Support/obs-studio/plugin_config/obs-websocket/config.json"
  PLAYLIST="/Users/greg.granger/OBS-Show/saved-shows/x-family-failure-midnight-preview/media/midnight-unique-unreleased/playlist-order.txt"
  LAUNCH_DIR="/Users/greg.granger/Library/LaunchAgents"
fi

DEST="$ROOT_DIR/now-playing"
SRC_DIR="$(cd "$(dirname "$0")" && pwd)"
PYTHON="/Applications/Xcode.app/Contents/Developer/Library/Frameworks/Python3.framework/Versions/3.9/Resources/Python.app/Contents/MacOS/Python"
if [[ ! -x "$PYTHON" ]]; then
  PYTHON="$(command -v python3)"
fi

mkdir -p "$DEST" "$LAUNCH_DIR" "$DEST/logs"
cp "$SRC_DIR/nye_now_playing_server.py" "$DEST/nye_now_playing_server.py"
cp "$SRC_DIR/obs_ws.py" "$DEST/obs_ws.py"
chmod 755 "$DEST/nye_now_playing_server.py"

LABEL="com.strongerbygrace.nye-now-playing"
PLIST="$LAUNCH_DIR/$LABEL.plist"
cat > "$PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>$LABEL</string>
  <key>ProgramArguments</key>
  <array>
    <string>$PYTHON</string>
    <string>$DEST/nye_now_playing_server.py</string>
    <string>--root</string>
    <string>$ROOT_DIR</string>
    <string>--playlist</string>
    <string>$PLAYLIST</string>
    <string>--obs-config</string>
    <string>$OBS_CONFIG</string>
    <string>--port</string>
    <string>18765</string>
  </array>
  <key>WorkingDirectory</key>
  <string>$DEST</string>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>$DEST/logs/stdout.log</string>
  <key>StandardErrorPath</key>
  <string>$DEST/logs/stderr.log</string>
</dict>
</plist>
EOF

echo "Installed files in $DEST"
echo "LaunchAgent $PLIST"
echo "Load only after the replacement is verified on a spare port and the old /tmp process can be stopped."
