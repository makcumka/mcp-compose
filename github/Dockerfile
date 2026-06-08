FROM node:20-alpine

# Install supergateway and github server globally
RUN npm install -g supergateway @modelcontextprotocol/server-github

WORKDIR /app

# Copy the entrypoint script
COPY entrypoint.sh /app/entrypoint.sh
RUN chmod +x /app/entrypoint.sh

EXPOSE 45004

ENTRYPOINT ["/app/entrypoint.sh", "supergateway", "--port", "45004", "--stdio", "npx --no-install @modelcontextprotocol/server-github"]
