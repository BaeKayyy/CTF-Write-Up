#!/bin/sh
set -e

mkdir -p /data/db
mongod --dbpath /data/db --bind_ip 127.0.0.1 --port 27017 --logpath /var/log/mongod.log --fork

exec node src/server.js
