#!/usr/bin/env bash
# Serves the console the film records: the testing console on :3011 over the matching CLI's console service on :9941.
# The console checkout is C:/Users/tyler/kc-film-v5 (kalix-console, branch film/modernize-v5-capture, from
# the local integration branch integration/2026-12-04) and the CLI is C:/Users/tyler/kc-film-v4-bin/akka.exe (akka/cli, a build of the testing branches).
#   bash website/demo/modernize-console/v5/serve.sh companion     (one terminal)
#   bash website/demo/modernize-console/v5/serve.sh console       (another)
set -e
BIN=/c/Users/tyler/kc-film-v4-bin
case "$1" in
  companion)
    # A home of its own, so the console service reads and writes none of the user's ~/.akka.
    mkdir -p "$BIN/home"
    export USERPROFILE="$(cygpath -w "$BIN/home")" HOME="$BIN/home" PATH="$BIN:$PATH"
    cd "$BIN"
    # "n" answers the offer to update the console's assets, which this service does not serve.
    echo n | ./akka.exe local console --port 9941 --allowed-origin http://localhost:3011
    ;;
  console)
    cd /c/Users/tyler/kc-film-v5/apps/local-console
    VITE_API_HOST=http://127.0.0.1:9941 npx vite --port 3011 --strictPort --mode development
    ;;
  *) echo "usage: serve.sh companion|console" >&2; exit 2 ;;
esac
