require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

app.use('/api/auth',     require('./routes/auth'));
app.use('/api/jarvis',   require('./routes/jarvis'));
app.use('/api/user',     require('./routes/user'));
app.use('/api/location', require('./routes/location'));
app.use('/api/alerts',   require('./routes/alerts'));

app.get('/api/health', (_req, res) => res.json({ ok: true, app: 'AuraVision', time: new Date().toISOString() }));
app.use((err, _req, res, _next) => res.status(500).json({ error: err.message }));

app.listen(PORT, () => {
  console.log(`\n👁️  AuraVision API → http://localhost:${PORT}/api/health`);
  console.log('   arjun@demo.com / demo123  (user)');
  console.log('   priya@demo.com / demo123  (guardian)\n');
});
