const labels = document.body.dataset;
const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = document.querySelector('[data-motion]');
const themeSwitch = document.querySelector('[data-theme]');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const canvas = document.querySelector('#field, #reader-field');
const context = canvas.getContext('2d');
const home = canvas.id === 'field';

function preference(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch {
    // Controls still work for the current page when storage is disabled.
  }
}

let paused = preference('motion') === 'paused';
let phase = 0;
let width = 0;
let height = 0;
let palette;
let quietAreas = [];
let frame = 0;
let previousTime;
let departure;
let hoveredDestination;
let focusedDestination;
let destination;
let destinationStrength = 0;
const destinationBounds = new Map();

function readPalette() {
  const styles = getComputedStyle(root);
  palette = ['--ink', '--accent', '--warm'].map(color => styles.getPropertyValue(color).trim());
}

function draw() {
  if (!context) return;
  context.clearRect(0, 0, width, height);
  const spacing = width < 761 ? 28 : 32;
  const rows = Math.ceil(height / spacing) + 2;
  const columns = Math.ceil(width / spacing) + 2;
  const progress = departure ? Math.min((performance.now() - departure.start) / 220, 1) : 0;
  const ease = 1 - (1 - progress) ** 4;
  const target = destinationBounds.get(destination);
  const reaction = !paused && !reducedMotion.matches && !departure ? destinationStrength : 0;

  for (let row = -1; row < rows; row++) {
    for (let column = -1; column < columns; column++) {
      const a = column * .37 + row * .28 + phase * .7;
      const b = column * .18 - row * .43 - phase * .53;
      let x = column * spacing + 15 * Math.sin(a) + 8 * Math.sin(b);
      let y = row * spacing + 15 * Math.cos(b) + 7 * Math.cos(a * 1.4);
      const pulse = .5 + .5 * Math.sin(column * .31 + row * .24 + phase * .35);
      let opacity = home ? .24 + .36 * pulse : .12 + .12 * pulse;
      let color = (column + 2 * row) % 11 === 0 ? palette[1] : palette[0];

      if (target && reaction > .01) {
        const dx = x - target.x;
        const dy = y - target.y;
        const distance = Math.hypot(dx / target.radiusX, dy / target.radiusY);
        if (distance > .4 && distance < 2.4) {
          const influence = Math.max(0, 1 - Math.abs(distance - 1) / 1.4) * reaction;
          const pull = (1 / distance - 1) * influence * .65;
          x += dx * pull;
          y += dy * pull;
          if (influence > .35 && (column + row) % 3 === 0) color = palette[2];
          opacity = Math.min(.6, opacity + .18 * influence);
        }
      }

      if (departure) {
        const dx = x - departure.x;
        const dy = y - departure.y;
        const distance = Math.hypot(dx, dy) || 1;
        const force = ease * 110 * Math.exp(-distance / 500);
        x += dx / distance * force;
        y += dy / distance * force;
        opacity *= 1 - .5 * ease;
      }

      for (const area of quietAreas) {
        if (x > area.left && x < area.right && y > area.top && y < area.bottom) opacity *= area.opacity;
      }

      context.globalAlpha = opacity;
      context.strokeStyle = context.fillStyle = color;
      context.beginPath();
      context.arc(x, y, 2 + 1.1 * Math.sin(column * .37 + row * .28 + phase * 1.2), 0, Math.PI * 2);
      if ((column + row) % 2 === 0) context.fill();
      else context.stroke();
    }
  }
  context.globalAlpha = 1;
}

function resizeField() {
  if (!context) return;
  const bounds = canvas.getBoundingClientRect();
  const scale = Math.min(devicePixelRatio, 2);
  width = bounds.width;
  height = bounds.height;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.lineWidth = .8;
  destinationBounds.clear();
  quietAreas = [...document.querySelectorAll('.identity, .entry, .home-approach, .stage > header, .stage > footer')].map(element => {
    const rect = element.getBoundingClientRect();
    if (element.matches('.entry')) {
      destinationBounds.set(element, {
        x: rect.x - bounds.x + rect.width / 2,
        y: rect.y - bounds.y + rect.height / 2,
        radiusX: rect.width / 2 + 20,
        radiusY: rect.height / 2 + 22,
      });
    }
    return {
      left: rect.left - bounds.left - 24,
      right: rect.right - bounds.left + 24,
      top: rect.top - bounds.top - 20,
      bottom: rect.bottom - bounds.top + 20,
      opacity: element.matches('.entry') ? .35 : .04,
    };
  });
  draw();
}

function animate(time) {
  const elapsed = Math.min(time - (previousTime ?? time), 50);
  phase += elapsed / 1000;
  if (home) {
    const next = hoveredDestination || focusedDestination;
    if (next) destination = next;
    destinationStrength += ((next ? 1 : 0) - destinationStrength) * (1 - Math.exp(-elapsed / 85));
  }
  previousTime = time;
  draw();
  frame = requestAnimationFrame(animate);
}

function updateMotion() {
  const stopped = paused || reducedMotion.matches;
  motionButton.textContent = reducedMotion.matches ? labels.reduced : paused ? labels.resume : labels.pause;
  motionButton.disabled = reducedMotion.matches;
  cancelAnimationFrame(frame);
  previousTime = undefined;
  draw();
  if (context && !stopped && !document.hidden) frame = requestAnimationFrame(animate);
}

function applyTheme() {
  const mode = themeSwitch.querySelector(':checked').value;
  const dark = mode === 'dark' || (mode === 'auto' && systemTheme.matches);
  root.classList.toggle('dark', dark);
  readPalette();
  draw();
}

themeSwitch.hidden = false;
themeSwitch.addEventListener('change', event => {
  preference('theme', event.target.value);
  applyTheme();
});
systemTheme.addEventListener('change', applyTheme);

if (context) {
  motionButton.hidden = false;
  const wrapper = motionButton.closest('.reader-motion-control');
  if (wrapper) wrapper.hidden = false;
  motionButton.addEventListener('click', () => {
    paused = !paused;
    preference('motion', paused ? 'paused' : 'playing');
    updateMotion();
  });
}

function syncPreferences() {
  paused = preference('motion') === 'paused';
  const theme = preference('theme');
  const mode = theme === 'dark' || theme === 'light' ? theme : 'auto';
  themeSwitch.querySelector(`[value="${mode}"]`).checked = true;
  applyTheme();
  updateMotion();
}

addEventListener('pageshow', () => {
  departure = undefined;
  hoveredDestination = undefined;
  focusedDestination = stage?.querySelector('.entry:focus-visible');
  destinationStrength = 0;
  syncPreferences();
});
addEventListener('storage', syncPreferences);
addEventListener('resize', resizeField);
document.addEventListener('visibilitychange', updateMotion);
reducedMotion.addEventListener('change', updateMotion);

const stage = document.querySelector('.stage');
if (stage) {
  new ResizeObserver(resizeField).observe(stage);
  for (const link of stage.querySelectorAll('.entry')) {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') hoveredDestination = link;
    });
    link.addEventListener('pointerleave', () => {
      if (hoveredDestination === link) hoveredDestination = undefined;
    });
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) focusedDestination = link;
    });
    link.addEventListener('blur', () => {
      if (focusedDestination === link) focusedDestination = undefined;
    });
    if (link.origin !== location.origin) continue;
    link.addEventListener('click', event => {
      if (!context || reducedMotion.matches || paused || event.detail === 0 || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      if (departure) return;
      const bounds = canvas.getBoundingClientRect();
      departure = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, start: performance.now() };
      setTimeout(() => location.assign(link.href), 220);
    });
  }
}

const bar = document.querySelector('.reader-bar');
if (bar) {
  const updateBarHeight = () => bar.parentElement.style.setProperty('--reader-bar-height', bar.offsetHeight + 'px');
  updateBarHeight();
  new ResizeObserver(updateBarHeight).observe(bar);
}

const graph = document.querySelector('.experience-graph');
if (graph) {
  const updateCareerLine = () => {
    const bounds = graph.getBoundingClientRect();
    const points = [...graph.querySelectorAll('.stop-point')].map(point => {
      const rect = point.getBoundingClientRect();
      return [rect.x - bounds.x + rect.width / 2, rect.y - bounds.y + rect.height / 2];
    });
    const path = points.map(([x, y], index) => {
      if (index === 0) return `M${x} ${y}`;
      const [previousX, previousY] = points[index - 1];
      const midpoint = (y + previousY) / 2;
      return `C${previousX} ${midpoint} ${x} ${midpoint} ${x} ${y}`;
    }).join(' ');
    graph.querySelector('svg').setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    graph.querySelector('.career-line').setAttribute('d', path);
  };
  new ResizeObserver(updateCareerLine).observe(graph);
}

const languageLink = document.querySelector('.language-link');
function syncLanguageAnchor() {
  const fragment = location.hash.slice(1);
  languageLink.hash = document.getElementById(fragment)?.matches('.experience-stop, .work-row, .home-approach') ? fragment : '';
}
syncLanguageAnchor();
addEventListener('hashchange', syncLanguageAnchor);

function openLinkedRole() {
  const article = document.getElementById(location.hash.slice(1));
  if (article?.matches('.experience-stop')) article.querySelector('.experience-details').open = true;
}

openLinkedRole();
addEventListener('hashchange', openLinkedRole);
readPalette();
resizeField();
syncPreferences();
document.fonts.ready.then(resizeField);
