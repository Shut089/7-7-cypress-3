#!/bin/sh
set -eu

if [ -x "/opt/homebrew/opt/openjdk@17/bin/java" ]; then
  JAVA_BIN="/opt/homebrew/opt/openjdk@17/bin/java"
elif command -v java >/dev/null 2>&1; then
  JAVA_BIN="$(command -v java)"
else
  echo "Java runtime not found. Install JDK 17 or ensure java is available in PATH." >&2
  exit 1
fi

exec "$JAVA_BIN" -jar springmvc-1.0-SNAPSHOT.jar --debug=false --logging.level.root=INFO
