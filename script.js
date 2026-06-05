/* =============================================
   DELOGICPRO — LANDING PAGE SCRIPTS
   ============================================= */

// NAV: scroll effect + mobile menu
const nav = document.getElementById('nav');
const navBurger = document.getElementById('navBurger');
const navMobile = document.getElementById('navMobile');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

navBurger?.addEventListener('click', () => {
  const isOpen = navMobile.classList.toggle('open');
  navBurger.setAttribute('aria-expanded', isOpen);
});

// Close mobile nav on link click
navMobile?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    navBurger.setAttribute('aria-expanded', 'false');
  });
});

// INTERSECTION OBSERVER — animate elements on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger sibling animations
      const siblings = entry.target.parentElement?.querySelectorAll('[data-animate], .flow-step, .role-card, .module-card, .tech-card, .faq-item, .timeline-item');
      if (siblings) {
        const index = Array.from(siblings).indexOf(entry.target);
        entry.target.style.transitionDelay = `${index * 80}ms`;
      }
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

// Observe all animatable elements
const animatables = document.querySelectorAll(
  '[data-animate], .flow-step, .flow-result, .role-card, .module-card, .tech-card, .faq-item, .timeline-item'
);

animatables.forEach(el => observer.observe(el));

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    const answer = btn.nextElementSibling;

    // Close all others
    document.querySelectorAll('.faq-question').forEach(other => {
      if (other !== btn) {
        other.setAttribute('aria-expanded', 'false');
        other.nextElementSibling?.classList.remove('open');
      }
    });

    // Toggle this one
    btn.setAttribute('aria-expanded', String(!isExpanded));
    answer?.classList.toggle('open', !isExpanded);
  });
});

// SMOOTH SCROLL for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navHeight = nav.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  });
});

// HERO: animate bars on load with delay
window.addEventListener('load', () => {
  // Trigger hero entrance
  document.querySelector('.hero-content')?.classList.add('hero-loaded');

  // Bar widths reset then animate
  const bars = document.querySelectorAll('.mcard-bar span');
  bars.forEach(bar => {
    const targetWidth = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => {
      bar.style.width = targetWidth;
    }, 800);
  });

  // Animate hero badge
  const badge = document.querySelector('.hero-badge');
  if (badge) {
    badge.style.opacity = '0';
    badge.style.transform = 'translateY(10px)';
    badge.style.transition = 'all 0.6s ease 0.2s';
    requestAnimationFrame(() => {
      badge.style.opacity = '1';
      badge.style.transform = 'translateY(0)';
    });
  }

  // Animate hero title words
  const title = document.querySelector('.hero-title');
  if (title) {
    title.style.opacity = '0';
    title.style.transform = 'translateY(20px)';
    title.style.transition = 'all 0.7s ease 0.35s';
    requestAnimationFrame(() => {
      title.style.opacity = '1';
      title.style.transform = 'translateY(0)';
    });
  }

  // Animate hero desc
  const desc = document.querySelector('.hero-desc');
  if (desc) {
    desc.style.opacity = '0';
    desc.style.transform = 'translateY(15px)';
    desc.style.transition = 'all 0.7s ease 0.5s';
    requestAnimationFrame(() => {
      desc.style.opacity = '1';
      desc.style.transform = 'translateY(0)';
    });
  }

  // Animate hero actions
  const actions = document.querySelector('.hero-actions');
  if (actions) {
    actions.style.opacity = '0';
    actions.style.transform = 'translateY(15px)';
    actions.style.transition = 'all 0.7s ease 0.65s';
    requestAnimationFrame(() => {
      actions.style.opacity = '1';
      actions.style.transform = 'translateY(0)';
    });
  }

  // Animate hero stats
  const stats = document.querySelector('.hero-stats');
  if (stats) {
    stats.style.opacity = '0';
    stats.style.transition = 'all 0.7s ease 0.8s';
    requestAnimationFrame(() => {
      stats.style.opacity = '1';
    });
  }
});

// COUNTER ANIMATION for stat values (optional, if numbers)
function animateCounter(element, target, duration = 1500) {
  const start = performance.now();
  const isNumber = !isNaN(parseInt(target));

  if (!isNumber) return;

  const endValue = parseInt(target);

  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * endValue);
    element.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  };

  requestAnimationFrame(update);
}

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('nav-active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('nav-active');
        }
      });
    }
  });
}, {
  threshold: 0.4
});

sections.forEach(section => navObserver.observe(section));

// Add nav-active styles dynamically
const style = document.createElement('style');
style.textContent = `
  .nav-links a.nav-active {
    color: var(--indigo-600) !important;
    background: var(--indigo-50) !important;
  }
`;
document.head.appendChild(style);

// TYPING EFFECT for hero title (optional enhancement)
// Already using CSS gradient text — keeping it static for better performance

// Floating cards parallax on mouse move
const heroSection = document.querySelector('.hero');
const floatCards = document.querySelectorAll('.float-card');
const mockup = document.querySelector('.dashboard-mockup');

if (heroSection && floatCards.length && mockup) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mockup.style.transform = `translateY(-12px) perspective(1000px) rotateY(${x * 4}deg) rotateX(${-y * 2}deg)`;

    floatCards.forEach((card, i) => {
      const factor = (i + 1) * 6;
      card.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });

  heroSection.addEventListener('mouseleave', () => {
    mockup.style.transform = '';
    floatCards.forEach(card => card.style.transform = '');
  });
}

// RIPPLE EFFECT on buttons
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();

    ripple.style.cssText = `
      position: absolute;
      width: 4px;
      height: 4px;
      background: rgba(255,255,255,0.5);
      border-radius: 50%;
      pointer-events: none;
      transform: translate(-50%, -50%) scale(0);
      animation: rippleAnim 0.6s ease-out forwards;
      left: ${e.clientX - rect.left}px;
      top: ${e.clientY - rect.top}px;
    `;

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 700);
  });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: translate(-50%, -50%) scale(80); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// Prefers reduced motion check
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  document.querySelectorAll('[data-animate], .flow-step, .role-card, .module-card, .tech-card, .faq-item, .timeline-item').forEach(el => {
    el.classList.add('visible');
  });
}

console.log('%cDeLogicPro Landing Page', 'font-size:18px;font-weight:bold;color:#6366F1;');
console.log('%cBuilt with ❤️ using vanilla HTML, CSS & JS', 'color:#6B7280;');
