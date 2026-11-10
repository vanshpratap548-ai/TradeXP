/**
 * TradeXP V5 Production Test Suite
 * Validates Landing Page, Command Center Terminal, Smart Search, Auth Modal, Theme Unification,
 * Academy Dashboard spacing/contrast, and AI Mentor API.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

test('V5 Landing Page — Nav & Hero Copy & Branding', () => {
  const html = read('index.html');
  
  // 1. Original Logo & Brand
  assert.match(html, /<img[^>]+src=["']logo\.png\?v=2["']/, 'Must use original logo.png');
  assert.match(html, /Trade<span class=["']brand-accent["']>XP<\/span>/, 'Must use official TradeXP wordmark');

  // 2. Navigation items: Home | Learn | Markets | Practice | Explore
  assert.match(html, /href=["']index\.html["'][^>]*>[\s\S]*?Home/, 'Home link present');
  assert.match(html, /href=["']dashboard\.html["'][^>]*>[\s\S]*?Learn/, 'Learn link present');
  assert.match(html, /href=["']research\.html["'][^>]*>[\s\S]*?Markets/, 'Markets link present');
  assert.match(html, /href=["']paper-trading\.html["'][^>]*>[\s\S]*?Practice/, 'Practice link present');
  assert.match(html, /id=["']explore-nav-wrap["']/, 'Explore dropdown navigation present');

  // 3. Right side controls
  assert.match(html, /id=["']header-search-btn["']/, 'Search button present');
  assert.match(html, /id=["']theme-toggle["']/, 'Theme toggle button present in navbar');

  // 4. Hero Headline & Subtext
  assert.match(html, /India's Interactive Stock Market Learning Platform/, 'Top badge matches spec');
  assert.match(html, /Learn Finance\./, 'Headline contains Learn Finance.');
  assert.match(html, /Experience Markets\./, 'Headline contains Experience Markets.');
  assert.match(html, /<span class=["']hero-turquoise-accent["']>Build Real Skills\.<\/span>/, 'Build Real Skills in turquoise accent');
  assert.match(html, /From your first stock to your first virtual trade — learn by doing\./, 'Lead text matches approved copy');

  // 5. Dual CTAs
  assert.match(html, /Start Learning Free/, 'Primary CTA for signed-out visitors');
  assert.match(html, /Explore Live Demo/, 'Secondary CTA for live demo');
});

test('V5 Market Command Center Terminal & 3 Floating Cards', () => {
  const html = read('index.html');

  // Terminal Container
  assert.match(html, /id=["']market-terminal["']/, 'Market terminal container present');
  assert.match(html, /id=["']tradexp_lightweight_chart["']/, 'Lightweight Charts mount point present');

  // 3 Floating Interactive Cards
  assert.match(html, /class=["'][^"']*hero-floating-card card-learn[^"']*["'][\s\S]*?href=["']dashboard\.html["']/, 'Learn floating card links to dashboard.html');
  assert.match(html, /class=["'][^"']*hero-floating-card card-practice[^"']*["'][\s\S]*?href=["']paper-trading\.html["']/, 'Practice floating card links to paper-trading.html');
  assert.match(html, /class=["'][^"']*hero-floating-card card-markets[^"']*["'][\s\S]*?href=["']research\.html["']/, 'Markets floating card links to research.html');

  // 5 Supported Symbols
  assert.match(html, /data-symbol=["']NIFTY["']/, 'NIFTY 50 tab present');
  assert.match(html, /data-symbol=["']SENSEX["']/, 'SENSEX tab present');
  assert.match(html, /data-symbol=["']BANKNIFTY["']/, 'BANK NIFTY tab present');
  assert.match(html, /data-symbol=["']RELIANCE["']/, 'RELIANCE tab present');
  assert.match(html, /data-symbol=["']TCS["']/, 'TCS tab present');

  // Timeframes
  assert.match(html, /data-range=["']1D["']/, '1D timeframe pill');
  assert.match(html, /data-range=["']1W["']/, '1W timeframe pill');
  assert.match(html, /data-range=["']1M["']/, '1M timeframe pill');
  assert.match(html, /data-range=["']1Y["']/, '1Y timeframe pill');

  // Terminal stats row
  assert.match(html, /class=["'][^"']*mockup-stats-row[^"']*["']/, 'Terminal stats row present');
  assert.match(html, /Virtual Capital/, 'Virtual Capital card present in terminal');
  assert.match(html, /Today's P&amp;L/, 'Simulated P&L card present in terminal');

  // Simple 3-step Journey
  assert.match(html, /SIMPLE 3-STEP JOURNEY/, '3-Step Journey tag present');
  assert.match(html, /How TradeXP Works/, 'How TradeXP Works title present');
  assert.match(html, /1\. Learn/, 'Step 1 Learn present');
  assert.match(html, /2\. Explore/, 'Step 2 Explore present');
  assert.match(html, /3\. Practice/, 'Step 3 Practice present');

  // Blocking splash screen removed
  assert.doesNotMatch(html, /id=["']tradexp-splash-screen["']/, 'Blocking splash screen removed for instant rendering');
});

test('V5 Smart Search — Indexing, Shortcuts & Hinglish Support', () => {
  assert.ok(fs.existsSync(path.join(ROOT, 'search.js')), 'search.js exists');
  assert.ok(fs.existsSync(path.join(ROOT, 'search.css')), 'search.css exists');

  const js = read('search.js');
  // Keyboard shortcut check
  assert.match(js, /metaKey \|\| e\.ctrlKey/, 'Cmd+K / Ctrl+K keyboard shortcut implemented');
  assert.match(js, /e\.key === 'Escape'/, 'Escape key handling implemented');

  // Hinglish & Synonyms dictionary check
  assert.match(js, /share kya hota hai/, 'Hinglish mapping for share kya hota hai');
  assert.match(js, /sip calculate/, 'Hinglish mapping for sip calculate');
  assert.match(js, /risk reward/, 'Search term for risk reward');

  // Content indexing categories
  assert.match(js, /category:\s*['"]Courses['"]/, 'Courses category indexed');
  assert.match(js, /category:\s*['"]Lessons['"]/, 'Lessons category indexed');
  assert.match(js, /category:\s*['"]Tools['"]/, 'Tools category indexed');
  assert.match(js, /category:\s*['"]Markets['"]/, 'Markets category indexed');
  assert.match(js, /category:\s*['"]AI Mentor['"]/, 'AI Mentor category indexed');
});

test('V5 Auth Modal — Centered Desktop & Safe ?auth=1 Consumption', () => {
  const css = read('auth.css');
  const js = read('auth.js');

  // Centered modal styling
  assert.match(css, /\.auth-drawer-backdrop\s*\{[\s\S]*?justify-content:\s*center;/, 'Backdrop centers modal on desktop');
  assert.match(css, /\.auth-drawer-panel\s*\{[\s\S]*?border-radius:\s*24px;/, 'Panel has rounded corners');

  // Safe ?auth=1 consumption
  assert.match(js, /urlParams\.get\(['"]auth['"]\)\s*===\s*['"]1['"]/, 'Detects auth=1');
  assert.match(js, /cleanUrl\.searchParams\.delete\(['"]auth['"]\)/, 'Deletes auth parameter from URL');
  assert.match(js, /window\.history\.replaceState/, 'Replaces state without reloading');

  // Escape listener
  assert.match(js, /e\.key === 'Escape'/, 'Escape closes auth modal');
});

test('V5 Global Dark Mode — CSS Tokens & Theme Synchronization', () => {
  const themeJs = read('theme.js');
  const homeCss = read('homepage.css');

  // ThemeProvider checks
  assert.match(themeJs, /tradexp_theme/, 'Stores theme in localStorage');
  assert.match(themeJs, /data-theme/, 'Sets data-theme on root');
  assert.match(themeJs, /tradexp:themechange/, 'Dispatches theme change event');

  // Homepage Dark Mode rules
  assert.match(homeCss, /\[data-theme="dark"\]\s+body\.tradexp-homepage-body/, 'Homepage dark body rule exists');
  assert.match(homeCss, /\[data-theme="dark"\]\s+\.hero-dashboard-mockup/, 'Dashboard mockup dark theme exists');
  assert.match(homeCss, /\[data-theme="dark"\]\s+\.market-stat-card/, 'Market card dark theme exists');
});

test('V5 Academy Dashboard — Spacing & Contrast Fixes', () => {
  const acadCss = read('academy-dashboard.css');
  const dashHtml = read('dashboard.html');

  // Header spacing fix
  assert.match(acadCss, /body\.academy-body-ref\s*\{[\s\S]*?padding-top:\s*0\s*!important;/, 'Overrides padding-top to fix header spacing');

  // Main container padding
  assert.match(acadCss, /\.ref-main-container\s*\{[\s\S]*?padding:\s*16px 28px 24px;/, 'Optimized padding prevents bottom overflow');

  // Contrast tokens
  assert.match(acadCss, /--text-dark:\s*#0F172A;/, 'High contrast text-dark');
  assert.match(acadCss, /--text-muted:\s*#475569;/, 'WCAG AA compliant text-muted');

  // 3D Shortcuts completely removed from Academy Dashboard
  assert.doesNotMatch(dashHtml, /ref-btn-3d-journey/, '3D Learning Journey button removed');
  assert.doesNotMatch(dashHtml, /href=["']course-journey\.html["']/, 'No links to course-journey.html in dashboard');
  assert.doesNotMatch(dashHtml, /3D Map/, 'No 3D Map shortcuts in dashboard');

  // Approved Horizontal 5-Module Learning Path intact
  assert.match(dashHtml, /data-module-id=["']stock_m1["']/, 'Module 1 present');
  assert.match(dashHtml, /data-module-id=["']stock_m2["']/, 'Module 2 present');
  assert.match(dashHtml, /data-module-id=["']stock_m3["']/, 'Module 3 present');
  assert.match(dashHtml, /data-module-id=["']stock_m4["']/, 'Module 4 present');
  assert.match(dashHtml, /data-module-id=["']stock_m5["']/, 'Module 5 present');
});

test('V5 AI Mentor Serverless API & Secure Fallback', () => {
  assert.ok(fs.existsSync(path.join(ROOT, 'api/ai-chat.js')), 'api/ai-chat.js exists');

  const apiCode = read('api/ai-chat.js');
  const aiJs = read('ai.js');

  // Key safety
  assert.match(apiCode, /process\.env\.GEMINI_API_KEY/, 'Reads GEMINI_API_KEY server-side');
  assert.match(apiCode, /AI_KEY_NOT_CONFIGURED/, 'Clean code returned when key is not configured');
  assert.doesNotMatch(apiCode, /console\.log\([^)]*process\.env/, 'Never logs env secrets');

  // Client integration
  assert.match(aiJs, /fetch\(['"]\/api\/ai-chat['"]/, 'ai.js calls /api/ai-chat');
  assert.match(aiJs, /activeLessonContext/, 'Supports contextual lesson explanations');
});
