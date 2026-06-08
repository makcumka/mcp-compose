FROM python:3.11-alpine

RUN apk add --no-cache nodejs npm

RUN npm install -g supergateway

RUN pip install --no-cache-dir mcp-server-memory

RUN mkdir -p /workspace
WORKDIR /workspace

EXPOSE 45009

ENTRYPOINT ["supergateway", "--port", "45009", "--stdio", "python", "-m", "mcp_server_memory"]
