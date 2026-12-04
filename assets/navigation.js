const header = document.querySelector('.site-header');
const sections = Array.from(document.querySelectorAll('main > section[id]'));
const sectionsById = new Map(sections.map((section) => [section.id, section]));
const languageLinks = document.querySelectorAll('[data-language]');
const introduction = sections[0];
const contact = sections.at(-1);

let headerOffset = 0;
let anchoredSection;
let updateFrame;

function measureHeader() {
  headerOffset = header.getBoundingClientRect().height + 16;
  document.documentElement.style.setProperty('--header-offset', `${headerOffset}px`);
}

function sectionAtReadingLine() {
  if (anchoredSection && Math.abs(window.scrollY - anchoredSection.scrollY) <= 2) {
    return anchoredSection.section;
  }
  anchoredSection = undefined;

  if (window.scrollY <= 2) return introduction;
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    return contact;
  }

  const readingLine = headerOffset + 8;
  let currentSection = introduction;
  for (const section of sections) {
    if (section.getBoundingClientRect().top > readingLine) break;
    currentSection = section;
  }
  return currentSection;
}

function updateLanguageLinks() {
  const { id } = sectionAtReadingLine();
  for (const link of languageLinks) {
    link.href = `/${link.dataset.language}/#${id}`;
  }
}

function queueLanguageUpdate() {
  if (updateFrame !== undefined) return;
  updateFrame = window.requestAnimationFrame(() => {
    updateFrame = undefined;
    updateLanguageLinks();
  });
}

function showSection(section) {
  section.scrollIntoView({ block: 'start' });
  anchoredSection = { section, scrollY: window.scrollY };
  updateLanguageLinks();
}

function followFragment() {
  const section = sectionsById.get(window.location.hash.slice(1));
  if (section || window.location.hash) {
    showSection(section ?? introduction);
  } else {
    updateLanguageLinks();
  }
}

// Native links handle navigation. Refresh a repeated anchor click and the
// destination of a language link immediately before the browser follows it.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;

  if (link.hasAttribute('data-language')) updateLanguageLinks();

  const isPlainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  if (isPlainClick && link.getAttribute('href')?.startsWith('#')) {
    const section = sectionsById.get(link.hash.slice(1));
    if (section) window.requestAnimationFrame(() => showSection(section));
  }
});

function reviewLayout() {
  measureHeader();
  if (anchoredSection) showSection(anchoredSection.section);
  else updateLanguageLinks();
}

measureHeader();
followFragment();
window.addEventListener('hashchange', followFragment);
window.addEventListener('pageshow', queueLanguageUpdate);
window.addEventListener('scroll', queueLanguageUpdate, { passive: true });
const headerObserver = new ResizeObserver(reviewLayout);
headerObserver.observe(header);
