// =============================================
// Striped Golf Simulator — Homepage Scripts
// Vanilla JS, no dependencies
// =============================================

// ----- 1. Sticky Navbar Scroll Effect -----
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (window.pageYOffset > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ----- 2. Mobile Menu Toggle -----
(function () {
    const toggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('open');
        });
    });
})();

// ----- 3. Smooth Scroll for Anchor Links -----
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        // Close mobile menu if open
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) navLinks.classList.remove('open');
    });
});

// ----- 4. FAQ Accordion -----
document.querySelectorAll('.faq-question').forEach(function (question) {
    question.addEventListener('click', function () {
        const parentItem = this.closest('.faq-item');
        const isActive = parentItem.classList.contains('active');

        // Close all other FAQ items
        document.querySelectorAll('.faq-item').forEach(function (item) {
            item.classList.remove('active');
        });

        // Toggle the clicked item (open if it was closed)
        if (!isActive) {
            parentItem.classList.add('active');
        }
    });
});

// ----- 5. Intersection Observer Fade-In -----
document.addEventListener('DOMContentLoaded', function () {
    var selectors = [
        '.section-header',
        '.bundle-card',
        '.product-card',
        '.seo-block',
        '.faq-item',
        '.warranty-feature',
        '.newsletter-inner'
    ];

    var elements = document.querySelectorAll(selectors.join(', '));

    elements.forEach(function (el) {
        el.classList.add('fade-in');
    });

    var observer = new IntersectionObserver(
        function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var el = entry.target;

                    // Staggered delay for card grids based on sibling index
                    if (el.classList.contains('bundle-card') || el.classList.contains('product-card')) {
                        var siblings = Array.from(el.parentElement.children).filter(function (child) {
                            return child.classList.contains('bundle-card') || child.classList.contains('product-card');
                        });
                        var index = siblings.indexOf(el);
                        el.style.transitionDelay = (index * 100) + 'ms';
                    }

                    el.classList.add('visible');
                    obs.unobserve(el);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        }
    );

    elements.forEach(function (el) {
        observer.observe(el);
    });
});

// ----- 6. Product Card Hover Shimmer -----
document.querySelectorAll('.product-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--shimmer-x', x + '%');
        card.style.setProperty('--shimmer-y', y + '%');
    });
});

// ----- 7. Contact Form Handler -----
(function () {
    var form = document.querySelector('.contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        alert("Thanks for reaching out! We'll be in touch shortly.");
    });
})();
