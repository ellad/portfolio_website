const menuButton = document.querySelector('[data-menu-button]');
const navLinks = document.querySelector('[data-nav-links]');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.dataset.open === 'true';
    navLinks.dataset.open = String(!isOpen);
    menuButton.setAttribute('aria-expanded', String(!isOpen));
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navLinks.dataset.open = 'false';
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

const aboutSection = document.querySelector('[data-about]');
const aboutToggle = document.querySelector('[data-about-toggle]');
const aboutSummary = document.querySelector('[data-about-summary]');
const aboutDetails = document.querySelector('[data-about-details]');

if (aboutSection && aboutToggle && aboutSummary && aboutDetails) {
  aboutToggle.addEventListener('click', () => {
    const willExpand = aboutSection.dataset.expanded !== 'true';

    aboutSection.dataset.expanded = String(willExpand);
    aboutToggle.setAttribute('aria-expanded', String(willExpand));
    aboutToggle.querySelector('.about-toggle__label').textContent = willExpand
      ? 'Collapse About me'
      : 'Expand About me';
    aboutSummary.setAttribute('aria-hidden', String(willExpand));
    aboutDetails.setAttribute('aria-hidden', String(!willExpand));
    aboutSummary.inert = willExpand;
    aboutDetails.inert = !willExpand;
  });
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const scrollProgress = document.querySelector('[data-scroll-progress]');
const scrollProgressBar = document.querySelector('[data-scroll-progress-bar]');

if (scrollProgress && scrollProgressBar) {
  let progressFrame;

  const updateScrollProgress = () => {
    const scrollableDistance = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableDistance > 0
      ? Math.min(1, Math.max(0, window.scrollY / scrollableDistance))
      : 1;
    const percentage = Math.round(progress * 100);

    scrollProgressBar.style.transform = `scaleX(${progress})`;
    scrollProgress.setAttribute('aria-valuenow', String(percentage));
    progressFrame = undefined;
  };

  const requestProgressUpdate = () => {
    if (progressFrame === undefined) {
      progressFrame = window.requestAnimationFrame(updateScrollProgress);
    }
  };

  updateScrollProgress();
  window.addEventListener('scroll', requestProgressUpdate, { passive: true });
  window.addEventListener('resize', requestProgressUpdate);
}
