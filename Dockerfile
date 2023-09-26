# Build
FROM node:18-alpine as build

WORKDIR /app

ENV PATH /app/node_modules/.bin:$PATH

COPY package*.json /app
RUN yarn install
COPY . .
RUN npm run build

EXPOSE 3000

CMD ["yarn", "run", "start"]
