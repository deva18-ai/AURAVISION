const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.post('/sos', auth, (req, res) => {
  const user = db.users.find(u => u.id === req.user.id);
  const guardian = db.guardians.find(g => g.userId === req.user.id);
  const location = db.locations.find(l => l.userId === req.user.id);
  const alert = { id: 'al_' + Date.now(), type: 'SOS', userId: req.user.id, userName: user?.name, guardianPhone: guardian?.guardianPhone, location: location || { lat: 11.0168, lng: 76.9558, address: 'Coimbatore' }, timestamp: new Date().toISOString(), resolved: false };
  db.alerts.unshift(alert);
  db.activities.unshift({ userId: req.user.id, title: '🆘 Emergency SOS triggered', time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }), status: 'danger' });
  console.log(`🚨 SOS from ${user?.name}`);
  res.json({ alert, message: `Alert sent to ${guardian?.guardianName || 'guardian'}` });
});

router.get('/', auth, (req, res) => {
  const { id, role } = req.user;
  if (role === 'parent') {
    const p = db.users.find(u => u.id === id);
    return res.json({ alerts: db.alerts.filter(a => a.userId === p?.linkedUserId).slice(0, 20) });
  }
  res.json({ alerts: db.alerts.filter(a => a.userId === id).slice(0, 20) });
});

router.patch('/:id/resolve', auth, (req, res) => {
  const a = db.alerts.find(a => a.id === req.params.id);
  if (!a) return res.status(404).json({ error: 'Not found' });
  a.resolved = true; a.resolvedAt = new Date().toISOString();
  res.json({ alert: a });
});

module.exports = router;
