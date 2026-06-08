FROM node:20-slim

# Install dependencies for Puppeteer (Chromium/Chrome)
RUN apt-get update \
    && apt-get install -y wget gnupg \
    && wget -q -O - https://dl-ssl.google.com/linux/linux_signing_key.pub | apt-key add - \
    && sh -c 'echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" >> /etc/apt/sources.list.d/google.list' \
    && apt-get update \
    && apt-get install -y google-chrome-stable fonts-ipafont-gothic fonts-wqy-zenhei fonts-thai-tlwg fonts-kacst fonts-freefont-ttf libxss1 \
      --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

RUN npm install -g @hisma/server-puppeteer supergateway

# Use an unprivileged user
RUN useradd -m mcpuser && mkdir -p /workspace && chown mcpuser:mcpuser /workspace
USER mcpuser

WORKDIR /workspace

EXPOSE 45007

ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome-stable

ENTRYPOINT ["npx", "-y", "supergateway", "--port", "45007", "--stdio", "npx", "-y", "@hisma/server-puppeteer"]
