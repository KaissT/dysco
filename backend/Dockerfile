FROM node:22.16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 9428

CMD ["npm", "start"]
