#!/bin/sh
CONFIG_FILE="/root/.config/gh/hosts.yml"

if [ -f "$CONFIG_FILE" ]; then
  echo "Reading GitHub token from hosts.yml..." >&2
  TOKEN=$(grep -A 2 "github.com:" "$CONFIG_FILE" | grep "oauth_token:" | awk '{print $2}')
  if [ -n "$TOKEN" ]; then
    export GITHUB_PERSONAL_ACCESS_TOKEN="$TOKEN"
    echo "GitHub token successfully loaded." >&2
  else
    echo "Warning: oauth_token not found in $CONFIG_FILE" >&2
  fi
else
  echo "Warning: $CONFIG_FILE not found. Please mount ~/.config/gh or set GITHUB_PERSONAL_ACCESS_TOKEN manually." >&2
fi

# Run the command passed to the container
exec "$@"
