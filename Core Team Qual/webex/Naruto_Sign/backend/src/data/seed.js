const crypto = require('crypto');
const characters = require('./characters');

const PASSWORD_CHARSET = 'abcdef0123456789';

function randomPassword(length = 24) {
  let out = '';
  const bytes = crypto.randomBytes(length);
  for (let i = 0; i < length; i += 1) {
    out += PASSWORD_CHARSET[bytes[i] % PASSWORD_CHARSET.length];
  }
  return out;
}

async function seedDatabase(db) {
  const characterCollection = db.collection('characters');
  if ((await characterCollection.countDocuments()) === 0) {
    await characterCollection.insertMany(characters);
  }

  const userCollection = db.collection('users');
  if ((await userCollection.countDocuments()) === 0) {
    await userCollection.insertMany([
      { username: 'narut_foan1', password: 'ramen-is-life' },
      { username: 'leaf_genin', password: 'believe-it-42' },
      { username: 'admin', password: randomPassword() }
    ]);
  }
}

module.exports = seedDatabase;
