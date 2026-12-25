// Show which section the reader is in. The page works fully without this file.
const links = [...document.querySelectorAll('.top nav a')];
const sections = links.map(link => document.querySelector(link.hash));

function markCurrent() {
  const line = window.innerHeight * 0.4;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let current = -1;
  sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= line) current = i; });
  if (atEnd) current = sections.length - 1;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', markCurrent, { passive: true });
addEventListener('resize', markCurrent);
markCurrent();

// Copy the email address and say whether it worked.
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
