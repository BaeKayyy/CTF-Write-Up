const { MongoClient } = require('mongodb');

let client = null;
let db = null;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function connectDB(uri, dbName, onRetry) {
  client = new MongoClient(uri);
  for (let attempt = 1; ; attempt += 1) {
    try {
      await client.connect();
      db = client.db(dbName);
      return db;
    } catch (err) {
      if (onRetry) onRetry(attempt, err);
      await sleep(2000);
    }
  }
}

function getDB() {
  if (!db) {
    throw new Error('Database connection has not been established yet');
  }
  return db;
}

module.exports = { connectDB, getDB };
