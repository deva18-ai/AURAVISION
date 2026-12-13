const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.post('/update', auth, (req, res) => {
  const e = { userId: req.user.id, lat: req.body.lat || 11.0168, lng: req.body.lng || 76.9558, address: req.body.address || 'Coimbatore', speed: req.body.speed || 0, heading: req.body.heading || 'N', accuracy: req.body.accuracy || 5, timestamp: new Date().toISOString() };
  const i = db.locations.findIndex(l => l.userId === req.user.id);
  if (i !== -1) db.locations[i] = e; else db.locations.push(e);
  res.json({ location: e });
});

router.get('/me', auth, (req, res) => {
  res.json({ location: db.locations.find(l => l.userId === req.user.id) || { lat: 11.0168, lng: 76.9558, address: 'Coimbatore', speed: 0, heading: 'N', accuracy: 5, timestamp: new Date().toISOString() } });
});

router.get('/child/:userId', auth, (req, res) => {
  res.json({ location: db.locations.find(l => l.userId === req.params.userId) || { lat: 11.0168, lng: 76.9558, address: 'Coimbatore', speed: 4.2, heading: 'North', accuracy: 3, timestamp: new Date().toISOString() } });
});

module.exports = router;
