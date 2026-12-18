FROM node:22-alpine@sha256:1314fb30ec37592d5845e5a160d522c0e680972aa534549940b8d73bde88481a
# Só o node roda em produção: atualiza o sistema e tira npm/yarn, que traziam pacotes vulneráveis.
RUN apk upgrade --no-cache && rm -rf /usr/local/lib/node_modules /opt/yarn* /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /usr/local/bin/yarn /usr/local/bin/yarnpkg
WORKDIR /app
COPY package.json app.js server.js ./
USER node
ENV PORT=8080
EXPOSE 8080
CMD ["node", "server.js"]
