#build
FROM node:22.16-alpine AS build
ARG ENVIRONMENT=docker
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build -- --configuration=$ENVIRONMENT


#serve
FROM nginx:alpine
COPY --from=build /app/dist/front-end /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
