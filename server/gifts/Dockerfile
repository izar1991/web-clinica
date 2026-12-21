FROM node:22-alpine
WORKDIR /shop
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-fund --no-audit --ignore-scripts --omit=dev
COPY --chown=node:node catalogue.mjs mail.mjs store.mjs index.mjs receipt-preview.mjs inspect.mjs ./
USER node
ENV NODE_ENV=production
CMD ["node", "index.mjs"]
