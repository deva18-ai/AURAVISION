/**
 * AuraVision Theme Manager
 * Injects dark/light mode toggle button into every page topnav
 * Excluded from login.html (not loaded there)
 */
(function () {
  const html = document.documentElement;

  // Apply saved theme immediately (before DOM loads to prevent flash)
  const saved = localStorage.getItem('av_theme') || 'dark';
  if (saved === 'light') html.classList.add('light-mode');

  function createToggleBtn() {
    const btn = document.createElement('button');
    btn.id = 'themeToggleBtn';
    btn.className = 'theme-toggle-btn';
    btn.title = saved === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    btn.textContent = saved === 'light' ? '🌙' : '☀️';

    btn.addEventListener('click', () => {
      const isLight = html.classList.toggle('light-mode');
      localStorage.setItem('av_theme', isLight ? 'light' : 'dark');
      btn.textContent = isLight ? '🌙' : '☀️';
      btn.title = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';

      // Smooth scale animation
      btn.style.transform = 'rotate(180deg) scale(0.8)';
      setTimeout(() => { btn.style.transform = 'rotate(0deg) scale(1)'; }, 240);
    });
    return btn;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const topnav = document.querySelector('.topnav');
    if (!topnav) return;

    const btn = createToggleBtn();

    // Find the right-side container in topnav (second major child)
    const children = Array.from(topnav.children);
    if (children.length >= 2) {
      const rightSide = children[children.length - 1];
      if (rightSide.classList.contains('row')) {
        rightSide.appendChild(btn);
      } else {
        // Wrap it
        const wrapper = document.createElement('div');
        wrapper.className = 'row';
        wrapper.style.gap = '8px';
        wrapper.style.alignItems = 'center';
        topnav.replaceChild(wrapper, rightSide);
        wrapper.appendChild(rightSide);
        wrapper.appendChild(btn);
      }
    } else {
      topnav.appendChild(btn);
    }
  });
})();
