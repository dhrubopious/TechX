document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    const navToggle = document.querySelector('.mobile-menu-toggle');
    const menuLinks = document.querySelectorAll('nav a');
    const pageLoader = document.createElement('div');
    pageLoader.className = 'page-loader';
    pageLoader.setAttribute('role', 'status');
    pageLoader.setAttribute('aria-label', 'Please wait');
    pageLoader.setAttribute('aria-hidden', 'true');
    pageLoader.innerHTML = `
        <div class="page-loader-content">
            <div class="page-loader-mark">
                <img src="logo2.png" alt="">
                <span aria-hidden="true">X</span>
            </div>
            <div class="page-loader-track" aria-hidden="true"><span></span></div>
        </div>
    `;
    document.body.append(pageLoader);

    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Element) || event.defaultPrevented ||
            event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const link = event.target.closest('a');
        if (!link || link.hasAttribute('download') ||
            (link.target && link.target !== '_self')) {
            return;
        }

        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin ||
            (destination.pathname === window.location.pathname &&
                destination.search === window.location.search)) {
            return;
        }

        pageLoader.classList.add('is-active');
        pageLoader.setAttribute('aria-hidden', 'false');
    });

    window.addEventListener('pageshow', () => {
        pageLoader.classList.remove('is-active');
        pageLoader.setAttribute('aria-hidden', 'true');
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (event) {
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // Header shadow on scroll
    const updateHeaderState = () => {
        if (!header) return;
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });

    // Mobile menu toggle
    if (navToggle && nav) {
        navToggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('nav-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    nav.classList.remove('nav-open');
                    navToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.reveal, .feature-card, .news-card, .testimonial-card, .about-badge, .leader-card, .value-item, .stat-item, .hero-content, .hero-contact-card, .about-page-content, .about-page-image, .services-hero-panel');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach((element, index) => {
        element.classList.add('reveal');
        element.style.transitionDelay = `${index * 90}ms`;
        revealObserver.observe(element);
    });

    // More dramatic parallax motion for hero and about hero elements
    const heroSections = document.querySelectorAll('.hero, .about-page-hero');

    const handleParallax = () => {
        const scrollY = window.scrollY;

        heroSections.forEach((section) => {
            const content = section.querySelector('.hero-content, .about-page-content, .services-hero-copy');
            const card = section.querySelector('.hero-contact-card, .about-page-image, .services-hero-panel');

            if (!content || !card) return;

            const offset = scrollY - section.offsetTop;
            const drift = Math.min(Math.max(offset * 0.14, -60), 60);

            content.style.transform = `translateY(${drift * 0.7}px) scale(1.01)`;
            card.style.transform = `translateY(${drift * 1.15}px) scale(1.02)`;
        });
    };

    handleParallax();
    window.addEventListener('scroll', handleParallax, { passive: true });

    const contactFormCard = document.querySelector('.contact-form-card');
    if (contactFormCard) {
        const logo = document.createElement('div');
        logo.className = 'contact-form-logo';
        logo.setAttribute('aria-hidden', 'true');
        contactFormCard.prepend(logo);

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            logo.animate([
                { transform: 'translate(-50%, -50%) translate(-14px, 8px) rotate(-8deg)' },
                { transform: 'translate(-50%, -50%) translate(14px, -8px) rotate(3deg)' }
            ], {
                duration: 10000,
                iterations: Infinity,
                direction: 'alternate',
                easing: 'ease-in-out'
            });
        }
    }

    // Resize update for menu state
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && nav) {
            nav.classList.remove('nav-open');
            if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
        }
    });
});