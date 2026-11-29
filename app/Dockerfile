# Stage 1: Build the application
# FROM --platform=linux/amd64 node:20 as build-stage
FROM node:20 as build-stage
WORKDIR /app
COPY app/package*.json ./
RUN npm install
COPY app/ ./
COPY shared ./shared
RUN npm run build

# Stage 2: Serve the application
# FROM --platform=linux/amd64 nginx:alpine
FROM nginx:alpine
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY app/nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
