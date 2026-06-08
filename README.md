# MCP Container Suite for AI Agents (with Trash-Safe Protection)

A ready-to-use **Docker Compose** configuration for running a suite of MCP (Model Context Protocol) servers. All servers are containerized, communicate via **SSE (Server-Sent Events)**, and feature **automatic trash-based file deletion** — AI agents can never permanently delete your files.

---

## Server Ports

| Port | Server | Description | Safety Mechanism |
| :--- | :--- | :--- | :--- |
| **45001** | `shell-mcp` | Shell command execution | `rm`, `rmdir`, `unlink` are replaced with safe wrappers that move files to `/workspace/.trash/` |
| **45002** | `context7-mcp` | Library documentation lookup | Read-only information API |
| **45003** | `git-mcp` | Git repository management | Scoped to `/workspace` only |
| **45004** | `github-mcp` | GitHub API interaction | Authenticated via host's `gh auth` |
| **45005** | `docker-mcp` | Docker management | Resource deletion blocked via socket-proxy (`DELETE=0`) |
| **45006** | `filesystem-mcp` | File operations | `delete_file` and `delete_directory` tools are intercepted and move files to `/workspace/.trash/` |
| **45007** | `puppeteer-mcp` | Browser automation | Ideal for UI testing by agents |
| **45008** | `sqlite-mcp` | SQLite database | Local DB for agent workflows (`/workspace/database.sqlite`) |
| **45009** | `memory-mcp` | Long-term memory (Knowledge Graph) | Persists architectural decisions across sessions |

---

## How Trash-Safe Deletion Works

1. **Terminal (`shell-mcp`):**
   - System binaries `rm`, `rmdir`, and `unlink` inside the container are replaced with a custom `rm.sh` wrapper script.
   - Any attempt by an AI agent to run `rm file.txt` or `rm -rf dir/` is automatically intercepted. The wrapper ignores formatting flags and safely moves files into `/workspace/.trash/` with a timestamp appended to prevent name collisions.

2. **Filesystem tools (`filesystem-mcp`):**
   - The `wrapper.js` script intercepts `delete_file` and `delete_directory` JSON-RPC requests from the AI agent.
   - Instead of actual deletion, the Node.js script moves files to the shared `/workspace/.trash/` folder and returns a success response to the AI agent.
   - **Auto-backup:** When the `write_file` tool is used (file overwrite), the original file is first copied to `/workspace/.trash/` with a timestamp. This protects against accidental code corruption by AI agents.

*Permanent file deletion by AI agents is fully blocked!* You can always clean the `.trash` folder yourself on the host machine.

---

## Git Hooks (Leak Protection)

The `workspace/.git/hooks/` directory contains a `pre-commit` hook. If an AI agent (or you) attempts to commit code containing:
- GitHub Personal Access Tokens (`ghp_...`)
- AWS Keys (`AKIA...`)
- Private Keys (`-----BEGIN PRIVATE KEY-----`)

The commit will be automatically blocked. This prevents accidental hardcoding of secrets into the repository.

---

## Quick Start

1. Start the stack:
   ```bash
   docker compose up -d --build
   ```

2. Connect your AI clients (Claude Desktop, Cursor, Cline, opencode) to the SSE endpoints (e.g., `http://localhost:45006/sse` for filesystem operations).

---

## OpenCode Integration

This project includes an [opencode](https://opencode.ai) configuration that instructs agents to prefer MCP tools over built-in shell/filesystem tools, ensuring all operations go through the trash-safe pipeline. See `.opencode/opencode.json` and `AGENTS.md`.

---
*[Русская версия](README.ru.md)*
