/* =========================================================
   Harmen Mehmood — Portfolio Script
   Vanilla JavaScript (ES6) — No frameworks / libraries
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initFooterYear();
  initStickyNavbar();
  initMobileMenu();
  initTypingAnimation();
  initScrollReveal();
  initActiveNavHighlight();
  initBackToTop();
  initContactForm();
});

/* ---------------------------------------------------------
   1. Footer year
--------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ---------------------------------------------------------
   2. Sticky navbar (adds background on scroll)
--------------------------------------------------------- */
function initStickyNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const toggleScrolled = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, { passive: true });
}

/* ---------------------------------------------------------
   3. Mobile menu toggle
--------------------------------------------------------- */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navCta = document.querySelector('.nav-cta');

  if (!menuToggle || !navLinks) return;

  const closeMenu = () => {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
    if (navCta) navCta.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  const toggleMenu = () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    if (navCta) navCta.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  };

  menuToggle.addEventListener('click', toggleMenu);

  // Close menu whenever a nav link is clicked
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ---------------------------------------------------------
   4. Typing animation in Hero section (vanilla JS)
--------------------------------------------------------- */
function initTypingAnimation() {
  const typedTextEl = document.getElementById('typedText');
  if (!typedTextEl) return;

  const phrases = [
    'Full Stack Web Developer',
    'Laravel Developer',
    'PHP Developer',
    'Problem Solver'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const typeLoop = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedTextEl.textContent = currentPhrase.substring(0, charIndex);

    let typingSpeed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 1600; // pause at full phrase
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // pause before typing next phrase
    }

    window.setTimeout(typeLoop, typingSpeed);
  };

  typeLoop();
}

/* ---------------------------------------------------------
   5. Scroll reveal animations using Intersection Observer
      Also triggers animated skill progress bars.
--------------------------------------------------------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const progressFills = document.querySelectorAll('.progress-fill');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // Animate skill progress bars once their card enters the viewport
  const progressObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const percent = fill.getAttribute('data-percent') || '0';
          fill.style.width = `${percent}%`;
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.4 }
  );

  progressFills.forEach((fill) => progressObserver.observe(fill));
}

/* ---------------------------------------------------------
   6. Active navigation link highlighting while scrolling
--------------------------------------------------------- */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('main section[id], #hero');
  const navLinkEls = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinkEls.length) return;

  const setActiveLink = (id) => {
    navLinkEls.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active-link', isMatch);
    });
  };

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((section) => navObserver.observe(section));
}

/* ---------------------------------------------------------
   7. Back to top button
--------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  if (!backToTopBtn) return;

  const toggleVisibility = () => {
    backToTopBtn.classList.toggle('visible', window.scrollY > 500);
  };

  toggleVisibility();
  window.addEventListener('scroll', toggleVisibility, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------
   8. Contact form validation + submission (Formspree)
      No backend of our own is needed — Formspree receives
      the POST request and forwards it to your inbox.
      Sign up free at https://formspree.io, create a form,
      and replace YOUR_FORM_ID in index.html's
      data-formspree-endpoint attribute with your real ID.
--------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('formSubmitBtn');

  const endpoint = form.getAttribute('data-formspree-endpoint');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const showError = (input, errorEl, message) => {
    input.classList.add('input-error');
    errorEl.textContent = message;
  };

  const clearError = (input, errorEl) => {
    input.classList.remove('input-error');
    errorEl.textContent = '';
  };

  const validateName = () => {
    const value = nameInput.value.trim();
    if (value.length < 2) {
      showError(nameInput, nameError, 'Please enter your full name.');
      return false;
    }
    clearError(nameInput, nameError);
    return true;
  };

  const validateEmail = () => {
    const value = emailInput.value.trim();
    if (!emailPattern.test(value)) {
      showError(emailInput, emailError, 'Please enter a valid email address.');
      return false;
    }
    clearError(emailInput, emailError);
    return true;
  };

  const validateMessage = () => {
    const value = messageInput.value.trim();
    if (value.length < 10) {
      showError(messageInput, messageError, 'Message should be at least 10 characters.');
      return false;
    }
    clearError(messageInput, messageError);
    return true;
  };

  // Validate on blur for immediate feedback
  nameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  messageInput.addEventListener('blur', validateMessage);

  const setSubmitting = (isSubmitting) => {
    submitBtn.disabled = isSubmitting;
    submitBtn.querySelector('span').textContent = isSubmitting ? 'Sending...' : 'Send Message';
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!(isNameValid && isEmailValid && isMessageValid)) {
      formSuccess.textContent = '';
      return;
    }

    // Guard against the placeholder endpoint still being in place
    if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
      formSuccess.style.color = '#f87171';
      formSuccess.textContent =
        'Form isn\u2019t connected yet \u2014 add your Formspree endpoint in index.html.';
      return;
    }

    setSubmitting(true);
    formSuccess.textContent = '';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      });

      if (response.ok) {
        formSuccess.style.color = '#34d399';
        formSuccess.textContent = `Thanks, ${nameInput.value.trim()}! Your message has been sent.`;
        form.reset();
      } else {
        formSuccess.style.color = '#f87171';
        formSuccess.textContent = 'Something went wrong. Please try again or email me directly.';
      }
    } catch (error) {
      formSuccess.style.color = '#f87171';
      formSuccess.textContent = 'Network error. Please check your connection and try again.';
    } finally {
      setSubmitting(false);
      window.setTimeout(() => {
        formSuccess.textContent = '';
      }, 6000);
    }
  });
}
