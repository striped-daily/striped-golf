// ============================================
// Striped Golf Simulator — Homepage Scripts
// Vanilla JS, no dependencies
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ------------------------------------------
  // 1. Sticky Navbar Scroll Effect
  // Adds .scrolled class to .navbar after 60px
  // ------------------------------------------
  const navbar = document.querySelector('.navbar');

  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ------------------------------------------
  // 2. Mobile Menu Toggle
  // Toggles .open on .nav-links via .mobile-toggle
  // Closes menu when a nav link is clicked
  // ------------------------------------------
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // ------------------------------------------
  // 3. Smooth Scroll for Anchor Links
  // ------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ------------------------------------------
  // 4. FAQ Accordion
  // Only one item open at a time
  // ------------------------------------------
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const parentItem = question.closest('.faq-item');
      const isActive = parentItem.classList.contains('active');

      // Close all FAQ items first
      document.querySelectorAll('.faq-item.active').forEach(item => {
        item.classList.remove('active');
      });

      // Toggle the clicked item (open only if it wasn't already active)
      if (!isActive) {
        parentItem.classList.add('active');
      }
    });
  });

  // ------------------------------------------
  // 5. Intersection Observer Fade-In
  // Adds .fade-in on load, .visible on viewport entry
  // Staggers cards by index with a small delay
  // ------------------------------------------
  const fadeSelectors = [
    '.section-header',
    '.bundle-card',
    '.product-card',
    '.seo-block',
    '.faq-item',
    '.warranty-feature',
    '.newsletter-inner'
  ];

  const fadeElements = document.querySelectorAll(fadeSelectors.join(', '));

  // Add .fade-in class to all target elements immediately
  fadeElements.forEach(el => {
    el.classList.add('fade-in');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;

        // Determine stagger delay for card groups
        const delay = el.dataset.fadeDelay || 0;

        setTimeout(() => {
          el.classList.add('visible');
        }, delay);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1 });

  // Assign stagger delays to card groups and observe
  const staggerGroups = ['.bundle-card', '.product-card'];

  staggerGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach((card, index) => {
      card.dataset.fadeDelay = index * 100; // 100ms stagger per card
    });
  });

  fadeElements.forEach(el => {
    observer.observe(el);
  });

  // ------------------------------------------
  // 6. Product Card Hover Shimmer
  // Sets --shimmer-x and --shimmer-y CSS vars
  // based on mouse position within the card
  // ------------------------------------------
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--shimmer-x', `${x}px`);
      card.style.setProperty('--shimmer-y', `${y}px`);
    });
  });

  // ------------------------------------------
  // 7. Contact Form Placeholder Submit
  // Prevents default and shows a thank-you alert
  // ------------------------------------------
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert("Thanks for reaching out! We'll be in touch shortly.");
    });
  }

});
