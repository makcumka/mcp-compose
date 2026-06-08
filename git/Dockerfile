FROM python:3.11-alpine

# Install git, openssh (for git over ssh), and nodejs/npm for supergateway
RUN apk add --no-cache git openssh nodejs npm

# Install supergateway globally
RUN npm install -g supergateway

# Install mcp-server-git via pip (it's a Python package)
RUN pip install --no-cache-dir mcp-server-git

# Copy entrypoint script
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Create workspace directory
RUN mkdir -p /workspace
WORKDIR /workspace

EXPOSE 45003

# Run the git server with auto-init of workspace repo
ENTRYPOINT ["/entrypoint.sh", "supergateway", "--port", "45003", "--stdio", "python", "-m", "mcp_server_git", "--repository", "/workspace"]
