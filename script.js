// ---------- 主题切换 ----------
const root = document.documentElement;
const toggleBtn = document.getElementById('themeToggle');
const THEME_KEY = 'mfr-theme';

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  toggleBtn.textContent = theme === 'dark' ? '☀️ 日间' : '🌙 夜间';
}

const savedTheme = localStorage.getItem(THEME_KEY);
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
applyTheme(savedTheme || (systemPrefersLight ? 'light' : 'dark'));

toggleBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

// ---------- 计数按钮 ----------
let count = 0;
const countEl = document.getElementById('count');
const hintEl = document.getElementById('counterHint');

document.getElementById('counterBtn').addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;

  if (count === 10) hintEl.textContent = '十次了，看来你挺喜欢点按钮 🙂';
  if (count === 25) hintEl.textContent = '二十五次……要不我们去写点真功能？';
  if (count === 50) hintEl.textContent = '五十次达成，这页面的全部交互都被你试过了 🎉';
});

// ---------- 实时时钟 ----------
const clockEl = document.getElementById('clock');

function tick() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString('zh-CN', { hour12: false });
}

tick();
setInterval(tick, 1000);

// ---------- 年份 ----------
document.getElementById('year').textContent = new Date().getFullYear();
