# 👁️ AuraVision — Complete Full-Stack App

AI-powered vision assistant for visually impaired persons with guardian monitoring portal.

---

## 📁 Project Structure

```
auravision/
├── backend/                     Node.js / Express API
│   ├── server.js                Main server entry point
│   ├── db.js                    In-memory database (seeded demo users)
│   ├── .env                     Environment variables
│   ├── package.json
│   ├── middleware/
│   │   └── auth.js              JWT authentication middleware
│   └── routes/
│       ├── auth.js              Login, register, guardian setup
│       ├── jarvis.js            Claude AI chat + object detection
│       ├── location.js          GPS location update/fetch
│       ├── alerts.js            SOS emergency alerts
│       └── user.js              Profile, settings, activity, stats
│
└── frontend/
    ├── login.html               Login / Register (role select → routing)
    ├── guardian-setup.html      Link guardian after user registration
    ├── shared.css               Full futuristic design system
    ├── logo.js                  AuraVision logo (base64 embedded)
    ├── user/
    │   ├── home.html            Live object detection + stats
    │   ├── navigate.html        Leaflet map + voice turn-by-turn
    │   ├── jarvis.html          JARVIS AI voice + text chat
    │   ├── sos.html             Emergency SOS button
    │   └── settings.html        Voice, features, guardian details
    └── guardian/
        ├── dashboard.html       Child overview + mini Leaflet map
        ├── track.html           Full GPS tracking + trail map
        ├── camera.html          Remote camera access
        ├── jarvis.html          Parent JARVIS AI (purple theme)
        └── alerts.html          SOS alerts + notification prefs
```

---

## 🚀 Setup & Run

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
Edit `backend/.env`:
```
PORT=5000
JWT_SECRET=your_secret_key
ANTHROPIC_API_KEY=sk-ant-your-key-here   # Optional — demo responses used without
NODE_ENV=development
```
Get your Anthropic API key at: https://console.anthropic.com

### 3. Start Backend
```bash
cd backend
npm run dev        # with auto-reload (nodemon)
# OR
npm start          # plain node
```

You'll see:
```
👁️  AuraVision API → http://localhost:5000/api/health
   arjun@demo.com / demo123  (user)
   priya@demo.com / demo123  (guardian)
```

### 4. Open Frontend
Open `frontend/login.html` in a browser.
Recommended: Use VS Code **Live Server** extension for best experience.

---

## 🧪 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| 👁️ Impaired User | arjun@demo.com | demo123 |
| 👨‍👩‍👦 Guardian | priya@demo.com | demo123 |

Use the **"⚡ Quick Demo Access"** buttons on the login page.

---

## 🗂️ Page-by-Page Workflow

### Login Flow
```
login.html
  → Select "Impaired User" + login  → user/home.html
  → Select "Guardian"    + login  → guardian/dashboard.html
  → New user registration           → guardian-setup.html → user/home.html
```

### User App (5 Tabs)
| Page | File | Features |
|------|------|---------|
| Home | user/home.html | Live object detection, stats grid, JARVIS shortcut |
| Navigate | user/navigate.html | Leaflet map, GPS pin, turn-by-turn voice nav |
| JARVIS | user/jarvis.html | Animated orb, voice STT, Claude AI chat, TTS |
| SOS | user/sos.html | Emergency button, backend alert, guardian notify |
| Settings | user/settings.html | Voice sliders, feature toggles, guardian details |

### Guardian App (5 Tabs)
| Page | File | Features |
|------|------|---------|
| Overview | guardian/dashboard.html | Stats, mini Leaflet map, activity feed |
| Track | guardian/track.html | Full GPS map, trail polyline, location history |
| Camera | guardian/camera.html | Remote camera UI, snapshot, flashlight |
| JARVIS | guardian/jarvis.html | Purple-theme AI, quick prompts, voice + text |
| Alerts | guardian/alerts.html | Live SOS alerts, resolve, notification prefs |

---

## 🔌 API Reference

### Auth
```
POST /api/auth/login             Login → returns JWT token
POST /api/auth/register          Create account
POST /api/auth/guardian-setup    Link guardian to user account
GET  /api/auth/me                Get current user + guardian info
```

### JARVIS AI
```
POST /api/jarvis/chat            Chat with Claude AI (or demo responses)
POST /api/jarvis/detect          Simulated object detection list
```

### Location
```
POST /api/location/update        Save user GPS coordinates
GET  /api/location/me            Get own location
GET  /api/location/child/:id     Guardian fetches child location
```

### Alerts
```
POST /api/alerts/sos             Trigger SOS emergency alert
GET  /api/alerts                 Get all alerts for current user/guardian
PATCH /api/alerts/:id/resolve    Mark SOS alert as resolved
```

### User
```
GET   /api/user/profile          Get profile
PATCH /api/user/settings         Save voice/feature settings
PATCH /api/user/guardian         Update guardian contact
GET   /api/user/activity         Today's activity log
GET   /api/user/stats            Distance, battery, status
GET   /api/user/child            Guardian: get linked child info
```

---

## 🎨 Design System

Colors extracted from the AuraVision logo:
- **Cyan** `#00d4ff` — primary accent
- **Blue** `#3a7bff` — navigation
- **Violet** `#7b5cff` — guardian theme / JARVIS parent
- **Pink** `#d44fff` — highlights
- **Green** `#00ffc4` — success / safe status
- **Danger** `#ff2d55` — SOS / emergency

Fonts: **Orbitron** (headings) · **Exo 2** (body) · **Share Tech Mono** (data)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla HTML/CSS/JS (zero framework — runs anywhere) |
| Maps | Leaflet.js + OpenStreetMap |
| Backend | Node.js + Express |
| AI | Anthropic Claude API (claude-sonnet-4-5) |
| Auth | JWT + bcryptjs |
| Voice | Web Speech API (TTS + STT, browser-native) |
| Database | In-memory JS arrays (swap for MongoDB/PostgreSQL in production) |

---

## 🔮 Production Upgrades

1. **Database** → Replace `db.js` with MongoDB/PostgreSQL
2. **Real SMS** → Integrate Twilio for SOS alerts
3. **WebSockets** → Socket.io for real-time location streaming
4. **Camera** → WebRTC peer connection for live video
5. **Object Detection** → TensorFlow.js or Google Vision API
6. **Push Notifications** → Firebase Cloud Messaging
7. **Deployment** → Backend: Railway/Render · Frontend: Vercel/Netlify

---

## 🐛 Troubleshooting

| Problem | Fix |
|---------|-----|
| JARVIS gives generic replies | Add `ANTHROPIC_API_KEY` to `backend/.env` |
| Map not loading | Check internet connection (OpenStreetMap tiles) |
| Speech not working | Use Chrome/Edge; allow microphone permission |
| Login fails | Use demo accounts or check backend is running on port 5000 |
| CORS errors | Ensure backend is running, frontend served via Live Server |
