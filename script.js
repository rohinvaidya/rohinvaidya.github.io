// Theme toggle
const themeToggle = document.getElementById('themeToggle');

if (localStorage.getItem('theme') === 'light') {
    themeToggle.querySelector('i').className = 'fas fa-moon';
}

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-mode');
    const isLight = document.documentElement.classList.contains('light-mode');
    themeToggle.querySelector('i').className = isLight ? 'fas fa-moon' : 'fas fa-sun';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger icon
    const spans = navToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }

    lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Sections can be much taller than the viewport on phones, so a fractional
// threshold may never trigger; use threshold 0 for them.
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0, rootMargin: '0px 0px -50px 0px' });

// Add fade-in animation to sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// Animate skill tags on scroll
const skillTags = document.querySelectorAll('.skill-tag');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1)';
            }, index * 50);
        }
    });
}, observerOptions);

skillTags.forEach(tag => {
    tag.style.opacity = '0';
    tag.style.transform = 'scale(0.8)';
    tag.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    skillObserver.observe(tag);
});

// Animate timeline items
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 200);
        }
    });
}, observerOptions);

timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-50px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    timelineObserver.observe(item);
});

// Animate service cards
const serviceCards = document.querySelectorAll('.service-card');
const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, observerOptions);

serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    serviceObserver.observe(card);
});

// Build a visible links row for each project card (hover overlays don't work on touch devices)
document.querySelectorAll('.project-card').forEach(card => {
    const links = card.querySelectorAll('.project-overlay a');
    if (!links.length) return;

    const row = document.createElement('div');
    row.className = 'project-links';

    links.forEach(link => {
        const icon = link.querySelector('i');
        const cls = icon ? icon.className : '';
        let label = link.getAttribute('title');
        let iconClass = cls;

        if (!label) {
            if (cls.includes('fa-apple')) label = 'App Store';
            else if (cls.includes('fa-youtube')) label = 'Demo';
            else if (cls.includes('fa-external-link')) label = 'Live Site';
            else label = 'GitHub';
        }

        const a = document.createElement('a');
        a.href = link.href;
        if (link.target === '_blank') {
            a.target = '_blank';
            a.rel = 'noopener';
        }
        a.innerHTML = `<i class="${iconClass}"></i> ${label}`;
        row.appendChild(a);
    });

    const content = card.querySelector('.project-content');
    if (content) content.appendChild(row);
});

// Project category filter chips (projects page)
const filterChips = document.querySelectorAll('.filter-chip');
if (filterChips.length) {
    const cards = document.querySelectorAll('.project-grid .project-card, .projects-grid .project-card');

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const filter = chip.dataset.filter;

            filterChips.forEach(c => {
                const isActive = c === chip;
                c.classList.toggle('active', isActive);
                c.setAttribute('aria-pressed', String(isActive));
            });

            cards.forEach(card => {
                const categories = (card.dataset.category || '').split(' ');
                const show = filter === 'all' || categories.includes(filter);
                card.style.display = show ? '' : 'none';
                if (show) {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }
            });
        });
    });
}

// Animate project cards
const projectCards = document.querySelectorAll('.project-card');
const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1)';
            }, index * 150);
        }
    });
}, observerOptions);

projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'scale(0.9)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    projectObserver.observe(card);
});

// Set active nav link based on current page URL
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
navLinks.forEach(link => {
    link.classList.remove('active');
    const isCaseStudyPage = currentPage.startsWith('case-study-') && link.getAttribute('href') === 'case-studies.html';
    if (link.getAttribute('href') === currentPage || isCaseStudyPage) {
        link.classList.add('active');
    }
});

// Update copyright year
const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.footer-content p');
if (footerText) {
    footerText.textContent = `© ${currentYear} Rohin Vaidya. All rights reserved.`;
}

// Preload hero image
const heroImage = document.querySelector('.profile-img');
if (heroImage) {
    const img = new Image();
    img.src = heroImage.src;
}

// See more / See less toggle for experience bullets
function toggleBullets(btn) {
    const extra = btn.previousElementSibling.querySelector('.extra-bullets');
    const isOpen = extra.classList.contains('open');

    if (isOpen) {
        extra.classList.remove('open');
        btn.textContent = 'See more \u2193';
    } else {
        extra.classList.add('open');
        btn.textContent = 'See less \u2191';
    }
}

console.log('Portfolio website loaded successfully!');
