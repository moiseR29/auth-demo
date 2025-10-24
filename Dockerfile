FROM node:16.15.1

WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn install

COPY . .

EXPOSE 4000

CMD yarn start:express
