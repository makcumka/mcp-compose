FROM node:20-alpine

# Install supergateway and official filesystem server globally
RUN npm install -g supergateway @modelcontextprotocol/server-filesystem

WORKDIR /app

# Copy the interceptor wrapper script
COPY wrapper.js /app/wrapper.js

# Create workspace directory
RUN mkdir -p /workspace

EXPOSE 45006

# Start the filesystem server wrapped in our filter script
ENTRYPOINT ["supergateway", "--port", "45006", "--stdio", "node /app/wrapper.js /workspace"]
