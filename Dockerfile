FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install 

COPY . .

RUN npm install -g pm2

RUN npm run build

EXPOSE 8080

CMD ["pm2-runtime" , "dist/src/app.js"]