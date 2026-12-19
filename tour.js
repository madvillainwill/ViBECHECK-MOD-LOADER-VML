'use strict';

// Marker and detail rectangles in the 1942 × 809 guide.
const parts = [
  [971, 104, 665, 5, 612, 45],
  [312, 323, 7, 260, 222, 125],
  [312, 421, 7, 385, 222, 73],
  [354, 630, 7, 457, 265, 347],
  [1863, 386, 1787, 455, 155, 151],
  [1663, 768, 1761, 629, 181, 180],
  [610, 216, 507, 264, 213, 143],
  [452, 83, 6, 9, 372, 149],
  [862, 738, 974, 677, 253, 132]
];
const scene = document.querySelector('#scene');
const art = document.querySelector('#art');
const zoom = document.querySelector('#zoom');
const crop = document.querySelector('#crop');
const narrow = matchMedia('(max-width: 780px)');
const entries = [...document.querySelectorAll('ol li')];
const pins = [];
let current = -1;
let pinned = -1;

function positionDetail() {
  if (current < 0) return;
  const [mx, my, x, y, w, h] = parts[current];
  const dial = current === 4 || current === 5;
  zoom.classList.toggle('dial', dial);
  zoom.classList.toggle('strip', current === 0);
  const width = crop.clientWidth;
  const scale = Math.min(width / w, 2.15, (narrow.matches ? 261 : scene.clientHeight * .61) / h);
  const height = Math.ceil(h * scale);
  const dx = Math.min(Math.max(0, (x + w / 2) * scale - width / 2), 1942 * scale - width);
  crop.style.height = height + 'px';
  crop.style.backgroundSize = 1942 * scale + 'px auto';
  crop.style.backgroundPosition = -dx + 'px ' + (-y * scale) + 'px';
  if (narrow.matches) return;
  const k = art.clientWidth / 1942;
  let left = mx < 971 ? mx * k + 45 : mx * k - zoom.offsetWidth - 45;
  let top = my * k - zoom.offsetHeight / 2;
  if (dial) {
    left = 1840 * k - zoom.offsetWidth;
    top = 362 * k - zoom.offsetHeight;
  } else if (current === 0 || current === 8) {
    left = (art.clientWidth - zoom.offsetWidth) / 2;
    top = 156 * k;
  }
  zoom.style.left = Math.max(6, Math.min(left, art.clientWidth - zoom.offsetWidth - 6)) + 'px';
  zoom.style.top = Math.max(6, Math.min(top, art.clientHeight - zoom.offsetHeight - 6)) + 'px';
}

function show(index) {
  current = index;
  entries.forEach((entry, i) => {
    entry.classList.toggle('on', index === i);
    pins[i].classList.toggle('on', index === i);
    pins[i].setAttribute('aria-pressed', pinned === i);
    entry.querySelector('button').setAttribute('aria-pressed', pinned === i);
  });
  zoom.hidden = index < 0;
  if (zoom.hidden) return;
  zoom.querySelector('strong').textContent = (index + 1) + ' · ' + entries[index].querySelector('b').textContent;
  zoom.querySelector('p').textContent = entries[index].querySelector('span').textContent;
  positionDetail();
}

function select(index) {
  pinned = index;
  show(index);
  const hash = index < 0 ? '' : '#hud-' + (index + 1);
  if (location.hash !== hash) history.replaceState(null, '', location.pathname + location.search + hash);
}

function bind(button, i) {
  button.type = 'button';
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && !narrow.matches) show(i);
  });
  button.addEventListener('pointerleave', () => {
    if (!narrow.matches) show(pinned);
  });
  button.addEventListener('focus', () => {
    if (button.matches(':focus-visible') && !narrow.matches) show(i);
  });
  button.addEventListener('blur', () => show(pinned));
  button.addEventListener('click', () => {
    select(pinned === i ? -1 : i);
    if (pinned < 0) return;
    const box = zoom.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) zoom.scrollIntoView({block: 'center'});
  });
}

entries.forEach((entry, i) => {
  const button = document.createElement('button');
  button.append(...entry.childNodes);
  entry.append(button);
  bind(button, i);

  const [x, y, left, top, width, height] = parts[i];
  const pin = document.createElement('button');
  pin.className = 'pin';
  pin.textContent = i + 1;
  pin.setAttribute('aria-label', (i + 1) + '. ' + entry.querySelector('b').textContent);
  entry.querySelector('span').id = 'description-' + (i + 1);
  pin.setAttribute('aria-describedby', 'description-' + (i + 1));
  pin.style.left = x / 1942 * 100 + '%';
  pin.style.top = y / 809 * 100 + '%';
  scene.append(pin);
  pins.push(pin);
  bind(pin, i);

  // Make the outlined HUD area work just like its numbered marker.
  const regions = [[left, top, width, height]];
  if (i === 6) regions.push([1388, 385, 182, 66]);
  for (const [a, b, w, h] of regions) {
    const target = document.createElement('div');
    target.setAttribute('aria-hidden', 'true');
    target.style.cssText = 'position:absolute;cursor:pointer;left:' + a / 1942 * 100 +
      '%;top:' + b / 809 * 100 + '%;width:' + w / 1942 * 100 + '%;height:' + h / 809 * 100 + '%';
    target.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !narrow.matches) show(i);
    });
    target.addEventListener('pointerleave', () => show(pinned));
    target.addEventListener('click', () => pin.click());
    scene.append(target);
  }
});

function fromLink() {
  const match = location.hash.match(/^#(?:hud|convoy)-([1-9])$/);
  pinned = match ? Number(match[1]) - 1 : -1;
  show(pinned);
}
document.querySelector('#instruction').hidden = false;
document.addEventListener('keydown', e => { if (e.key === 'Escape') select(-1) });
document.addEventListener('click', e => {
  if (e.target === art || !e.target.closest('button,#scene,a')) select(-1);
});
window.addEventListener('hashchange', fromLink);
window.addEventListener('resize', positionDetail);
fromLink();
