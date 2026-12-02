#!/bin/sh
cd "$(dirname "$0")"
URL="http://localhost:8000"
if command -v open >/dev/null 2>&1; then open "$URL" 2>/dev/null || true
elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL" 2>/dev/null || true
fi
if command -v python3 >/dev/null 2>&1; then
  python3 -m http.server 8000
elif command -v python >/dev/null 2>&1; then
  python -m http.server 8000
else
  echo "Python 3 was not found. Install Python 3 and run this script again."
  exit 1
fi
