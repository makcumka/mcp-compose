FROM node:20-alpine

# Install supergateway and docker-mcp globally
RUN npm install -g supergateway mcp-server-docker

EXPOSE 45005

# Start the docker server
ENTRYPOINT ["supergateway", "--port", "45005", "--stdio", "npx --no-install mcp-server-docker"]
