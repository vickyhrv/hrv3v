FROM node:24-alpine
WORKDIR /app
COPY deploy/server.mjs deploy/server.mjs
COPY dist/ dist/
RUN mkdir inbox && chown node:node inbox && chmod 700 inbox
ENV HRV_INBOX=/app/inbox HRV_BIND_ADDRESS=0.0.0.0
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=4s --retries=3 CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
CMD ["node","deploy/server.mjs"]
