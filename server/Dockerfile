# FROM --platform=linux/amd64 node:20
FROM node:20
WORKDIR /usr/src/app
COPY server/package*.json ./
RUN npm install
COPY server/ ./
COPY shared ./shared
RUN npm run build
EXPOSE 3000
# Don't call npm start so that nest can still look at dist/src/server/main.js for local dev
CMD ["node", "dist/src/main.js"]
