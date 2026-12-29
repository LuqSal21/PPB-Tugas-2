/* === NAVBAR SCROLL EFFECT === */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

/* === MOBILE MENU TOGGLE === */
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('mobileMenu');

toggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
  const spans = toggle.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '1';
    spans[2].style.transform = '';
  }
});

const closeMobileMenu = () => {
  menu.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.querySelectorAll('span').forEach(s => {
    s.style.transform = '';
    s.style.opacity = '1';
  });
};

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !menu.contains(e.target)) {
    closeMobileMenu();
  }
});

/* === INTERSECTION OBSERVER FOR SCROLL REVEAL === */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* === ACTIVE SECTION NAVIGATION HIGHLIGHT === */
const sections = document.querySelectorAll('section[id]');
const desktopLinks = document.querySelectorAll('.nav-links a');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

const highlightNav = () => {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      desktopLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
      mobileLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
};

window.addEventListener('scroll', highlightNav, { passive: true });

/* === SMOOTH SCROLL WITH OFFSET === */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      const headerOffset = 64;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

/* === COPY EMAIL BUTTON INTERACTION === */
const copyBtn = document.getElementById('copyEmailBtn');
const copyLabel = document.getElementById('copyBtnLabel');
if (copyBtn && copyLabel) {
  copyBtn.addEventListener('click', () => {
    const email = 'ghofursalim2@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      copyLabel.textContent = 'Disalin!';
      copyBtn.style.borderColor = 'var(--accent)';
      copyBtn.style.color = 'var(--accent)';
      copyBtn.style.background = 'var(--accent-light)';
      setTimeout(() => {
        copyLabel.textContent = 'Salin';
        copyBtn.style.borderColor = '';
        copyBtn.style.color = '';
        copyBtn.style.background = '';
      }, 2200);
    }).catch(() => {
      window.location.href = `mailto:${email}`;
    });
  });
}
