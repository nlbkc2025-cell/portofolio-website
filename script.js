// The page reads fully without this file. It adds the release simulation,
// the current-section marker and the copy button.

const links = [...document.querySelectorAll('header nav a')];
const sections = links.map(link => document.querySelector(link.hash));
function markCurrent() {
  const line = innerHeight * 0.25;
  let current = -1;
  sections.forEach((section, i) => { if (scrollY > 40 && section.getBoundingClientRect().top <= line) current = i; });
  if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
  links.forEach((link, i) => i === current ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current'));
}
addEventListener('scroll', markCurrent, { passive: true });
addEventListener('resize', markCurrent);
markCurrent();

const stages = [...document.querySelectorAll('#stages li')];
const good = document.getElementById('good');
const bad = document.getElementById('bad');
const result = document.getElementById('result');
const testText = stages[1].querySelector('span');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wait = ms => new Promise(done => setTimeout(done, calm.matches ? 0 : ms));

async function release(hasBug) {
  good.disabled = bad.disabled = true;
  stages.forEach(stage => stage.className = '');
  testText.textContent = '148 automated tests run';
  result.textContent = 'Releasing…';
  for (const [i, stage] of stages.entries()) {
    stage.className = 'going';
    if (i === 1) {
      const last = hasBug ? 91 : 148;
      for (let n = 0; n <= last && !calm.matches; n += 7) { testText.textContent = `${n} of 148 tests passed`; await wait(45); }
      testText.textContent = hasBug ? 'A test found the bug' : 'All 148 tests passed';
    } else {
      await wait(650);
    }
    if (hasBug && i === 1) {
      stage.className = 'failed';
      stages.slice(2).forEach(next => next.className = 'off');
      result.textContent = 'Stopped. The bug never reached visitors, and the old version is still running.';
      break;
    }
    stage.className = 'done';
    if (i === stages.length - 1) result.textContent = 'Released and healthy. Visitors now have the new version.';
  }
  good.disabled = bad.disabled = false;
  (hasBug ? bad : good).focus({ preventScroll: true });
}
document.getElementById('controls').hidden = false;
good.addEventListener('click', () => release(false));
bad.addEventListener('click', () => release(true));

const copy = document.getElementById('copy');
const copied = document.getElementById('copied');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('nlbkc2025@gmail.com');
      copied.textContent = 'Email address copied.';
    } catch {
      copied.textContent = 'Copying was blocked. Select the address above to copy it.';
    }
  });
}
