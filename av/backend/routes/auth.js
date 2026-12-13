const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const auth = require('../middleware/auth');
const S = () => process.env.JWT_SECRET || 'av_secret';
const sign = u => jwt.sign({ id: u.id, email: u.email, role: u.role, name: u.name }, S(), { expiresIn: '7d' });

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    if (!name || !email || !password || !role) return res.status(400).json({ error: 'All fields required' });
    if (db.users.find(u => u.email === email)) return res.status(409).json({ error: 'Email already exists' });
    const id = 'u_' + Date.now();
    const user = { id, name, email, password: await bcrypt.hash(password, 10), phone: phone || '', role, settings: { voiceRate: 1, voicePitch: 1, volume: 1, haptics: true, autoDetect: true, nightMode: false, navVoice: true } };
    db.users.push(user);
    const { password: _, ...safe } = user;
    res.status(201).json({ token: sign(user), user: safe, guardianInfo: null });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const user = db.users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ error: 'Invalid credentials' });
    const { password: _, ...safe } = user;
    res.json({ token: sign(user), user: safe, guardianInfo: db.guardians.find(g => g.userId === user.id) || null });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/guardian-setup', auth, (req, res) => {
  const { guardianName, guardianPhone, guardianEmail, relation } = req.body;
  if (!guardianName || !guardianPhone) return res.status(400).json({ error: 'Name and phone required' });
  const g = { id: 'g_' + Date.now(), userId: req.user.id, guardianName, guardianPhone, guardianEmail: guardianEmail || '', relation: relation || 'Parent' };
  const i = db.guardians.findIndex(x => x.userId === req.user.id);
  if (i !== -1) db.guardians[i] = g; else db.guardians.push(g);
  const u = db.users.find(u => u.id === req.user.id); if (u) u.guardianId = g.id;
  res.json({ guardian: g });
});

router.get('/me', auth, (req, res) => {
  const u = db.users.find(u => u.id === req.user.id);
  if (!u) return res.status(404).json({ error: 'Not found' });
  const { password, ...safe } = u;
  res.json({ user: safe, guardianInfo: db.guardians.find(g => g.userId === u.id) || null });
});

module.exports = router;
