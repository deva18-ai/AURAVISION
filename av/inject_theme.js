const fs = require('fs');
const path = require('path');

const filesToUpdate = [
  'guardian/alerts.html', 'guardian/camera.html', 'guardian/dashboard.html',
  'guardian/jarvis.html', 'guardian/track.html', 'guardian-setup.html',
  'user/home.html', 'user/jarvis.html', 'user/navigate.html',
  'user/settings.html', 'user/sos.html'
];

filesToUpdate.forEach(file => {
  const p = path.join(__dirname, 'frontend', file);
  if (!fs.existsSync(p)) return;
  let cnt = fs.readFileSync(p, 'utf8');
  
  // Link theme.js before </body>
  const depth = file.includes('/') ? '../' : './';
  if (!cnt.includes('theme.js')) {
    cnt = cnt.replace('</body>', `<script src="${depth}theme.js"></script>\n</body>`);
  }
  
  fs.writeFileSync(p, cnt, 'utf8');
});
console.log('Injected theme.js script into files');
