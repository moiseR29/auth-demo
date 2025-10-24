/* eslint-disable no-undef */
/* eslint-disable @typescript-eslint/no-var-requires */
require('dotenv').config();

module.exports = {
  env: process.env.NODE_ENV,
  port: process.env.PORT,
  postgres: {
    host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    password: process.env.PG_PASSWORD,
    user: process.env.PG_USER,
    database: process.env.PG_DATABASE,
  },
  auth: {
    secret: process.env.AUTH_SECRET,
    session_secret: process.env.AUTH_SESSION_SECRET,
    expired: process.env.AUTH_EXPIRED,
  },
  /*   mongo: {
    url: process.env.MONGO_URL,
    db: process.env.MONGO_DB,
    collection: process.env.MONGO_COLLECTION,
  }, */
  redis: {
    url: process.env.REDIS_URL,
  },
};
