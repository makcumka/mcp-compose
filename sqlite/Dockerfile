FROM python:3.11-alpine

# Install sqlite and nodejs/npm for supergateway
RUN apk add --no-cache sqlite nodejs npm

RUN npm install -g supergateway

RUN pip install --no-cache-dir mcp-server-sqlite

RUN mkdir -p /workspace
WORKDIR /workspace

EXPOSE 45008

ENTRYPOINT ["supergateway", "--port", "45008", "--stdio", "python", "-m", "mcp_server_sqlite", "--db-path", "/workspace/database.sqlite"]
