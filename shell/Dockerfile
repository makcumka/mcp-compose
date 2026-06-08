FROM python:3.11-alpine

# Install tools, nodejs, npm, bash, git, curl
RUN apk add --no-cache bash git curl openssh nodejs npm

# Install python shell-mcp and supergateway
RUN pip install --no-cache-dir mcp-shell-server
RUN npm install -g supergateway

# Create workspace directory
RUN mkdir -p /workspace

# Replace system rm, rmdir, unlink with symlinks to our safe rm script
COPY rm.sh /tmp/rm.sh
RUN rm -f /bin/rmdir /bin/unlink /usr/bin/rm /usr/bin/rmdir /usr/bin/unlink && \
    rm -f /bin/rm && cp /tmp/rm.sh /bin/rm && chmod +x /bin/rm && \
    ln -s /bin/rm /bin/rmdir && \
    ln -s /bin/rm /bin/unlink && \
    ln -s /bin/rm /usr/bin/rm && \
    ln -s /bin/rm /usr/bin/rmdir && \
    ln -s /bin/rm /usr/bin/unlink

# Create a restricted user and change ownership of workspace
RUN adduser -D -u 1000 mcpuser && \
    chown -R mcpuser:mcpuser /workspace

USER mcpuser
WORKDIR /workspace

EXPOSE 45001

# Run via supergateway to expose as SSE
ENTRYPOINT ["supergateway", "--port", "45001", "--stdio", "mcp-shell-server"]
