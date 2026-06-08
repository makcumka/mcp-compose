FROM node:20-alpine

# Install supergateway and context7 globally
RUN npm install -g supergateway @upstash/context7-mcp

EXPOSE 45002

# Start the context7 server
ENTRYPOINT ["supergateway", "--port", "45002", "--stdio", "npx --no-install @upstash/context7-mcp"]
