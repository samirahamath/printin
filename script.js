// ========== Print In - Interactive JavaScript ==========

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initBackToTop();
    initCardAnimations();
    initContactForm();
    initScrollAnimations();
    initFilters();
});

// ========== Floating Particles ==========
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 4 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 10;
        const opacity = Math.random() * 0.5 + 0.1;

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: linear-gradient(135deg, rgba(255,107,157,${opacity}), rgba(124,58,237,${opacity}));
            border-radius: 50%;
            left: ${posX}%;
            top: ${posY}%;
            animation: particleFloat ${duration}s ease-in-out ${delay}s infinite;
            pointer-events: none;
        `;

        container.appendChild(particle);
    }

    // Add particle animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
            25% { transform: translate(30px, -50px) scale(1.2); opacity: 1; }
            50% { transform: translate(-20px, -80px) scale(0.8); opacity: 0.3; }
            75% { transform: translate(40px, -30px) scale(1.1); opacity: 0.8; }
        }
    `;
    document.head.appendChild(style);
}

// ========== Navbar Scroll Effect ==========
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ========== Mobile Menu ==========
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileBtn');
    const navLinks = document.querySelector('.nav-links');

    if (!menuBtn) return;

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');

        if (navLinks) {
            navLinks.classList.toggle('mobile-open');
        }
    });

    // Add mobile menu styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .mobile-menu.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .mobile-menu.active span:nth-child(2) { opacity: 0; }
        .mobile-menu.active span:nth-child(3) { transform: rotate(-45deg) translate(7px, -6px); }
        
        @media (max-width: 768px) {
            .nav-links.mobile-open {
                display: flex !important;
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: rgba(15, 10, 26, 0.98);
                backdrop-filter: blur(20px);
                padding: 2rem;
                gap: 1.5rem;
                border-bottom: 1px solid rgba(255,255,255,0.1);
            }
        }
    `;
    document.head.appendChild(style);
}

// ========== Smooth Scroll ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                document.querySelector('.nav-links')?.classList.remove('mobile-open');
                document.getElementById('mobileBtn')?.classList.remove('active');
            }
        });
    });
}

// ========== Back to Top Button ==========
function initBackToTop() {
    const backTopBtn = document.getElementById('backTop');
    if (!backTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 400) {
            backTopBtn.classList.add('visible');
        } else {
            backTopBtn.classList.remove('visible');
        }
    });

    backTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========== Card Hover Animations ==========
function initCardAnimations() {
    const cards = document.querySelectorAll('.product-card, .step, .testimonial');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function (e) {
            this.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', function (e) {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add tilt effect to product cards
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ========== Contact Form ==========
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const data = {};
        formData.forEach((value, key) => data[key] = value);

        // Show success animation
        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;

        btn.innerHTML = '✅ Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

        // Reset form
        this.reset();

        // Reset button after 3 seconds
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 3000);
    });
}

// ========== Scroll Reveal Animations ==========
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .section-header, .product-card, .step, .testimonial, .contact-info, .contact-form {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .product-card:nth-child(1) { transition-delay: 0s; }
        .product-card:nth-child(2) { transition-delay: 0.1s; }
        .product-card:nth-child(3) { transition-delay: 0.2s; }
        .product-card:nth-child(4) { transition-delay: 0.3s; }
        .product-card:nth-child(5) { transition-delay: 0.4s; }
        .product-card:nth-child(6) { transition-delay: 0.5s; }
        
        .step:nth-child(1) { transition-delay: 0s; }
        .step:nth-child(3) { transition-delay: 0.2s; }
        .step:nth-child(5) { transition-delay: 0.4s; }
        
        .testimonial:nth-child(1) { transition-delay: 0s; }
        .testimonial:nth-child(2) { transition-delay: 0.15s; }
        .testimonial:nth-child(3) { transition-delay: 0.3s; }
    `;
    document.head.appendChild(style);

    // Observe elements
    document.querySelectorAll('.section-header, .product-card, .step, .testimonial, .contact-info, .contact-form').forEach(el => {
        observer.observe(el);
    });
}

// ========== Cursor Glow Effect (Optional Enhancement) ==========
function initCursorGlow() {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.style.cssText = `
        position: fixed;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(255,107,157,0.15) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: opacity 0.3s;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
}

// Initialize cursor glow on desktop only
if (window.innerWidth > 768) {
    initCursorGlow();
}

// ========== Counter Animation ==========
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (target >= 1000 ? 'K+' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (target >= 1000 ? 'K+' : '+');
        }
    }, 16);
}

// ========== Dynamic Year in Footer ==========
document.addEventListener('DOMContentLoaded', () => {
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = `© ${currentYear} Print In. All rights reserved. Made with 💖`;
    }
});

// ========== Filter Functionality ==========
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card[data-category]');
    const galleryItems = document.querySelectorAll('.gallery-item[data-category]');

    if (filterBtns.length === 0) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;

            // Filter products
            if (productCards.length > 0) {
                productCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.4s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }

            // Filter gallery items
            if (galleryItems.length > 0) {
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.style.display = 'flex';
                        item.style.animation = 'fadeIn 0.4s ease forwards';
                    } else {
                        item.style.display = 'none';
                    }
                });
            }
        });
    });

    // Add fadeIn animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
}

console.log('🎁 Print In - Landing Page Loaded Successfully!');
