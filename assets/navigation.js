const header = document.querySelector('.site-header');
const sections = Array.from(document.querySelectorAll('main > section[id]'));
const nestedTargets = [...document.querySelectorAll('[data-section-target][id]')];
const destinations = new Map([...sections, ...nestedTargets].map((element) => [element.id, element]));
const caseStudy = document.querySelector('.project-case-study');
const galleryWindow = document.querySelector('.basis-gallery .image-window');
const galleryNotice = document.querySelector('.gallery-unavailable');
const projectImages = [...document.querySelectorAll('.project-grid img')];
const galleryLinks = [...document.querySelectorAll('.gallery-link')];
const languageLinks = document.querySelectorAll('[data-language]');
const introduction = sections[0];
const contact = sections.at(-1);

let headerOffset = 0;
let anchoredSection;
let pendingSection;
let updateFrame;

function measureHeader() {
  headerOffset = header.getBoundingClientRect().height + 16;
  document.documentElement.style.setProperty('--header-offset', `${headerOffset}px`);
}

function sectionAtReadingLine() {
  if (pendingSection) {
    const panelTop = pendingSection.getBoundingClientRect().top + window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollMargin = parseFloat(getComputedStyle(pendingSection).scrollMarginTop) || 0;
    const destination = Math.max(0, Math.min(panelTop - headerOffset - scrollMargin, maxScroll));
    if (Math.abs(window.scrollY - destination) <= 2) {
      anchoredSection = { section: pendingSection, scrollY: window.scrollY };
      pendingSection = undefined;
    }
  }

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

function currentGalleryLink() {
  return galleryLinks.find((link) => link.hash === window.location.hash);
}

function updateGalleryCurrent() {
  const selected = currentGalleryLink() ?? galleryLinks[0];
  for (const link of galleryLinks) {
    if (link === selected) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  const imageUnavailable = document.getElementById(selected.getAttribute('aria-controls')).hidden;
  galleryWindow.hidden = imageUnavailable;
  galleryNotice.hidden = !imageUnavailable;
}

function hideUnavailableImage(image) {
  if (!image.complete || image.naturalWidth > 0) return;

  const figure = image.closest('figure');
  if (figure.classList.contains('gallery-frame')) {
    figure.hidden = true;
    updateGalleryCurrent();
    return;
  }

  image.hidden = true;
  figure.querySelector('figcaption > p').hidden = true;
}

function updateLanguageLinks(target) {
  const section = target ?? sectionAtReadingLine();
  let destination = section;
  if (!target && section.id === 'projects') {
    const { top, bottom } = caseStudy.getBoundingClientRect();
    const readingLine = headerOffset + 8;
    destination = top <= readingLine && readingLine < bottom
      ? caseStudy
      : currentGalleryLink() ?? section;
  }
  for (const link of languageLinks) {
    link.href = '/' + link.dataset.language + '/#' + destination.id;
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
  pendingSection = undefined;
  section.scrollIntoView({ block: 'start', behavior: 'instant' });
  anchoredSection = { section, scrollY: window.scrollY };
  updateLanguageLinks();
}

function trackSection(section) {
  pendingSection = section;
  anchoredSection = undefined;
  queueLanguageUpdate();
}

function followFragment() {
  updateGalleryCurrent();
  const section = destinations.get(window.location.hash.slice(1));
  if (section) trackSection(section);
  else if (window.location.hash) showSection(introduction);
  else {
    pendingSection = undefined;
    anchoredSection = undefined;
    queueLanguageUpdate();
  }
}

// Gallery controls switch locally. Other fragment links keep native navigation.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;

  if (link.hasAttribute('data-language')) updateLanguageLinks(pendingSection);

  const isPlainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  if (!isPlainClick || event.defaultPrevented || !link.getAttribute('href')?.startsWith('#')) return;

  if (galleryLinks.includes(link)) {
    event.preventDefault();
    if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
    pendingSection = undefined;
    anchoredSection = { section: link, scrollY: window.scrollY, inPlace: true };
    updateGalleryCurrent();
    updateLanguageLinks();
    return;
  }

  const section = destinations.get(link.hash.slice(1));
  if (!section) return;

  if (section === caseStudy) {
    event.preventDefault();
    if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
    updateGalleryCurrent();
    caseStudy.focus({ preventScroll: true });
    trackSection(caseStudy);
    caseStudy.scrollIntoView({ block: 'start' });
    return;
  }

  trackSection(section);
});

function clearPendingSection() {
  pendingSection = undefined;
}

function reviewLayout() {
  measureHeader();
  if (anchoredSection && !anchoredSection.inPlace) showSection(anchoredSection.section);
  else updateLanguageLinks();
}

document.addEventListener('error', (event) => {
  if (projectImages.includes(event.target)) hideUnavailableImage(event.target);
}, true);
for (const image of projectImages) hideUnavailableImage(image);

measureHeader();
updateGalleryCurrent();
if (window.location.hash) {
  showSection(destinations.get(window.location.hash.slice(1)) ?? introduction);
} else {
  updateLanguageLinks();
}
window.addEventListener('hashchange', followFragment);
window.addEventListener('pageshow', () => {
  updateGalleryCurrent();
  queueLanguageUpdate();
});
window.addEventListener('scroll', queueLanguageUpdate, { passive: true });
window.addEventListener('scrollend', () => {
  updateLanguageLinks();
  clearPendingSection();
});
window.addEventListener('wheel', clearPendingSection, { passive: true });
window.addEventListener('touchmove', clearPendingSection, { passive: true });
const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
window.addEventListener('keydown', (event) => {
  if (event.defaultPrevented || event.altKey || !scrollKeys.has(event.key)) return;
  if (event.key === ' ' && event.target instanceof Element && event.target.closest('button')) return;
  clearPendingSection();
});
const headerObserver = new ResizeObserver(reviewLayout);
headerObserver.observe(header);
