#!/bin/sh
# Ensure /workspace is a git repository before starting the MCP server
if [ ! -d /workspace/.git ]; then
  git init /workspace
  git -C /workspace config user.email "agent@mcp.local"
  git -C /workspace config user.name "MCP Agent"
fi
exec "$@"
