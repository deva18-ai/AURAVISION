const bcrypt = require('bcryptjs');
const db = { users: [], guardians: [], locations: [], alerts: [], activities: [] };

(async () => {
  const h1 = await bcrypt.hash('demo123', 10);
  const h2 = await bcrypt.hash('demo123', 10);
  db.users.push(
    { id: 'u001', name: 'Arjun Kumar', email: 'arjun@demo.com', password: h1, phone: '+91 98765 43210', role: 'user', guardianId: 'g001', settings: { voiceRate: 1, voicePitch: 1, volume: 1, haptics: true, autoDetect: true, nightMode: false, navVoice: true } },
    { id: 'u002', name: 'Priya Kumar', email: 'priya@demo.com', password: h2, phone: '+91 98765 11111', role: 'parent', linkedUserId: 'u001' }
  );
  db.guardians.push({ id: 'g001', userId: 'u001', guardianName: 'Priya Kumar', guardianPhone: '+91 98765 11111', guardianEmail: 'priya@demo.com', relation: 'Parent' });
  db.locations.push({ userId: 'u001', lat: 11.0168, lng: 76.9558, address: 'Racecourse Road, Coimbatore', speed: 4.2, heading: 'North', accuracy: 3, timestamp: new Date().toISOString() });
  ['🏠 Left home|8:32 AM','🚌 Bus stop boarded|8:47 AM','🛒 Entered store|9:12 AM','🧭 Navigation active|9:40 AM'].forEach(s => {
    const [t, time] = s.split('|');
    db.activities.push({ userId: 'u001', title: t, time, status: 'safe' });
  });
})();
module.exports = db;
