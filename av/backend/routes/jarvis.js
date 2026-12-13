const router = require('express').Router();
const auth = require('../middleware/auth');
let Anthropic;
try { Anthropic = require('@anthropic-ai/sdk'); } catch { }

const DEMO_U = ['I am scanning your environment. Path ahead is clear for 10 meters.', 'You are on Racecourse Road heading north. Destination is 800 metres away.', 'A person is 2 metres ahead — please slow down slightly. You are safe.', 'Battery 95%. GPS strong. You have walked 2.4 km today. Keep going!'];
const DEMO_P = ['Your child is on Main Road, Coimbatore, moving safely at 4 km/h.', 'No emergency alerts today. Arjun visited home, bus stop, and store.', 'Last location update was 2 minutes ago. All safety parameters normal.', 'GPS strong. Battery 95%. Your child is navigating safely.'];

router.post('/chat', auth, async (req, res) => {
  const { messages } = req.body;
  const isParent = req.user.role === 'parent';
  const system = isParent
    ? 'You are JARVIS in AuraVision guardian portal. Speak to a parent monitoring their visually impaired child. Reassuring and concise. Plain text only. Under 3 sentences.'
    : `You are JARVIS in AuraVision for visually impaired persons. Help ${req.user.name || 'the user'} with navigation and safety. Plain text, no markdown. Under 3 sentences. Warm and empowering.`;

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key || key === 'your_key_here' || !Anthropic) {
    const pool = isParent ? DEMO_P : DEMO_U;
    return setTimeout(() => res.json({ reply: pool[Math.floor(Math.random() * pool.length)] }), 600);
  }
  try {
    const client = new Anthropic({ apiKey: key });
    const r = await client.messages.create({ model: 'claude-sonnet-4-5', max_tokens: 400, system, messages: (messages || []).slice(-10) });
    res.json({ reply: r.content[0]?.text || 'I am having trouble. Please try again.' });
  } catch {
    const pool = isParent ? DEMO_P : DEMO_U;
    res.json({ reply: pool[Math.floor(Math.random() * pool.length)] });
  }
});

router.post('/detect', auth, (_req, res) => {
  const pool = [
    { label: 'Person ahead', distance: '1.5m', risk: 'high', dir: '↑' },
    { label: 'Chair — left', distance: '0.8m', risk: 'high', dir: '←' },
    { label: 'Box on floor', distance: '2.5m', risk: 'medium', dir: '↑' },
    { label: 'Door ahead', distance: '4.0m', risk: 'low', dir: '↑' },
    { label: 'Wall — right', distance: '0.4m', risk: 'high', dir: '→' },
    { label: 'Bicycle nearby', distance: '3.0m', risk: 'medium', dir: '←' },
    { label: 'Clear path', distance: '8.0m', risk: 'low', dir: '↑' },
  ];
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 4 + Math.floor(Math.random() * 2));
  res.json({ objects: shuffled, timestamp: new Date().toISOString() });
});

module.exports = router;
