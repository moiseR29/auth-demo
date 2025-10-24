#!/bin/bash

set -e

echo "Current Directory"

echo $PWD

echo "Set Environments"

echo "Current .env"

if [ ! -f .env ]; then
  echo "create .env because dont exists"
  touch .env
fi

cat .env

echo "Circle Branch: $CIRCLE_BRANCH"

echo "Set .env"

echo "AUTH_SECRET=$AUTH_SECRET" > .env
echo "AUTH_SESSION_SECRET=$AUTH_SESSION_SECRET" >> .env
echo "AUTH_EXPIRED=$AUTH_EXPIRED" >> .env
echo "PG_HOST=$PG_HOST" >> .env
echo "PG_PORT=$PG_PORT" >> .env
echo "PG_PASSWORD=$PG_PASSWORD" >> .env
echo "PG_USER=$PG_PASSWORD" >> .env
echo "PG_DATABASE=$PG_DATABASE" >> .env
echo "MONGO_URL=$MONGO_URL" >> .env
echo "MONGO_COLLECTION=$MONGO_COLLECTION" >> .env
echo "MONGO_DB=$MONGO_DB" >> .env
echo "REDIS_URL=$REDIS_URL" >> .env
echo "ENV=$ENV" >> .env
echo "NODE_ENV=$NODE_ENV" >> .env


echo "Current .env"
cat .env