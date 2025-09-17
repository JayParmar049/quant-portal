FROM node:18
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --production
COPY . .
CMD ["node", "src/server.js"]
