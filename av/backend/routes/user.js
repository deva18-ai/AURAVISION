const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.get('/profile', auth, (req, res) => {
  const u = db.users.find(u => u.id === req.user.id);
  if (!u) return res.status(404).json({ error: 'Not found' });
  const { password, ...safe } = u;
  res.json({ user: safe });
});

router.patch('/settings', auth, (req, res) => {
  const u = db.users.find(u => u.id === req.user.id);
  if (!u) return res.status(404).json({ error: 'Not found' });
  u.settings = { ...(u.settings || {}), ...req.body };
  res.json({ settings: u.settings });
});

router.patch('/guardian', auth, (req, res) => {
  const g = db.guardians.find(g => g.userId === req.user.id);
  if (!g) return res.status(404).json({ error: 'Not found' });
  Object.assign(g, req.body);
  res.json({ guardian: g });
});

router.get('/activity', auth, (req, res) => {
  let uid = req.user.id;
  if (req.user.role === 'parent') { const p = db.users.find(u => u.id === uid); uid = p?.linkedUserId || uid; }
  res.json({ activities: db.activities.filter(a => a.userId === uid).slice(0, 15) });
});

router.get('/stats', auth, (_req, res) => {
  res.json({ stats: { distanceToday: (Math.random() * 3 + 1).toFixed(1), status: 'safe', battery: Math.floor(Math.random() * 20 + 80), temperature: Math.floor(Math.random() * 5 + 26), locationsVisited: 4 } });
});

router.get('/child', auth, (req, res) => {
  if (req.user.role !== 'parent') return res.status(403).json({ error: 'Forbidden' });
  const p = db.users.find(u => u.id === req.user.id);
  const c = db.users.find(u => u.id === p?.linkedUserId);
  if (!c) return res.status(404).json({ error: 'No linked child' });
  const { password, ...safe } = c;
  res.json({ child: safe });
});

module.exports = router;
