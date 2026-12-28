const express = require('express');
const { getDB } = require('../config/db');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  const limit = Number.parseInt(req.query.limit, 10);
  const cursor = getDB().collection('characters').find({}, { projection: { _id: 0 } });
  if (Number.isFinite(limit) && limit > 0) {
    cursor.limit(limit);
  }
  const results = await cursor.toArray();
  res.json(results);
}));

router.get('/search', asyncHandler(async (req, res) => {
  const query = typeof req.query.q === 'string' ? req.query.q : '';
  const filter = query ? { name: { $regex: query, $options: 'i' } } : {};
  const results = await getDB()
    .collection('characters')
    .find(filter, { projection: { _id: 0 } })
    .toArray();
  res.json(results);
}));

router.post('/filter', asyncHandler(async (req, res) => {
  const { village, clan, jutsu } = req.body || {};
  const filter = {};

  if (village) filter.village = village;
  if (clan) filter.clan = clan;
  if (jutsu) filter.jutsu = { $regex: jutsu, $options: 'i' };

  const results = await getDB()
    .collection('characters')
    .find(filter, { projection: { _id: 0 } })
    .toArray();
  res.json(results);
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const character = await getDB()
    .collection('characters')
    .findOne({ id: req.params.id }, { projection: { _id: 0 } });

  if (!character) {
    return res.status(404).json({ message: 'Character not found.' });
  }
  res.json(character);
}));

module.exports = router;
