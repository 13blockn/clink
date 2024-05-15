FROM node:20
WORKDIR /usr/src/app
COPY server/package*.json ./
RUN npm install
COPY server/ ./
COPY shared ./shared
EXPOSE 3000
CMD ["npm", "start"]
