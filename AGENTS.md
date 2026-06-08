# Tool usage priority

When multiple tools can accomplish the same task, prefer MCP tools (prefixed with `compose-`) over built-in tools. This project's MCP servers provide sandboxed, trash-safe operations.

## MCP → built-in mapping

| Task | Prefer (MCP) | Fallback (built-in) |
|------|-------------|---------------------|
| Shell commands | `compose-shell_shell_execute` | `bash` |
| Read files | `compose-fs_read_text_file` | `read` |
| Write files | `compose-fs_write_file` | `write` |
| Edit files | `compose-fs_edit_file` | `edit` |
| List directory | `compose-fs_list_directory` | `read` (dir) |
| Search files | `compose-fs_search_files` | `glob` |
| Grep/search content | `grep` (no MCP equivalent) | — |
| Git operations | `compose-git_*` | `bash git ...` |
| GitHub operations | `compose-github_*` | `bash gh ...` |
| Web fetch | `webfetch` (no MCP equivalent) | — |

## Key rules

1. **Filesystem operations MUST use compose-fs tools.** They route deletions through Trash instead of permanent removal.
2. **Shell commands MUST use compose-shell.** It enforces command whitelist and safe `rm`/`rmdir`/`unlink`.
3. **Git/GitHub MUST use compose-git/compose-github.** They are scoped to `/workspace` and properly authenticated.
4. Built-in `grep` and `webfetch` are still fine — no MCP equivalents exist for those.
