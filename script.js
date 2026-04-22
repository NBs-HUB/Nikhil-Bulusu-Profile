const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyFeedback = document.getElementById('copyFeedback');
const revealEls = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

navAnchors.forEach(anchor => {
  anchor.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('NikhilVBulusu@gmail.com');
      copyFeedback.textContent = 'Email copied to clipboard.';
    } catch (error) {
      copyFeedback.textContent = 'Copy failed. Email: NikhilVBulusu@gmail.com';
    }

    window.setTimeout(() => {
      copyFeedback.textContent = '';
    }, 2500);
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.18
});

revealEls.forEach((el) => revealObserver.observe(el));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.getAttribute('id');

    navAnchors.forEach((anchor) => {
      anchor.classList.toggle('active', anchor.getAttribute('href') === `#${id}`);
    });
  });
}, {
  rootMargin: '-35% 0px -45% 0px',
  threshold: 0
});

sections.forEach((section) => sectionObserver.observe(section));
