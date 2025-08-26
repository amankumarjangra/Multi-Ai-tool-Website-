document.addEventListener('DOMContentLoaded', () => {
    // Initialize Barba.js
    initBarba();
});

function initBarba() {
    // Define transitions
    barba.init({
        debug: false,
        transitions: [{
            name: 'default-transition',
            leave(data) {
                // Create leave animation with GSAP
                return gsap.to(data.current.container, {
                    opacity: 0,
                    y: -20,
                    duration: 0.5,
                    ease: 'power2.inOut'
                });
            },
            enter(data) {
                // Scroll to top
                window.scrollTo(0, 0);

                // Create enter animation with GSAP
                return gsap.from(data.next.container, {
                    opacity: 0,
                    y: 20,
                    duration: 0.5,
                    ease: 'power2.inOut'
                });
            }
        }],
        views: [{
            namespace: 'home',
            beforeEnter() {
                // Reinitialize page-specific animations and scripts
                if (window.loadAnimations) {
                    window.loadAnimations();
                }
            }
        }]
    });

    // Create smooth parallax effect for scroll-based animations
    barba.hooks.after(() => {
        // Set up ScrollTrigger for new page content
        setupScrollAnimations();
    });

    // Handle browser back/forward buttons
    barba.hooks.ready(() => {
        // Reinitialize scripts and listeners when navigating with history API
        initPageSpecificScripts();
    });
}

// Set up scroll-based animations with GSAP ScrollTrigger
function setupScrollAnimations() {
    // Reset ScrollTrigger (needed when reusing triggers)
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());

    // Hero section parallax effect
    gsap.to('.hero-content', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 100,
        ease: 'none'
    });

    gsap.to('.hero-3d-container', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 150,
        ease: 'none'
    });

    // Tool cards stagger on scroll
    const toolsTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: '.tools-grid',
            start: 'top bottom',
            end: 'center center',
            scrub: 1
        }
    });

    // Add subtle rotation to cards on scroll
    document.querySelectorAll('.tool-card').forEach((card, index) => {
        const direction = index % 2 === 0 ? 1 : -1;

        toolsTimeline.to(card, {
            rotateZ: direction * 2,
            duration: 0.5,
            ease: 'power1.inOut'
        }, index * 0.1);
    });

    // Footer parallax effect
    gsap.from('.footer-content', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top bottom',
            end: 'top center',
            scrub: true
        },
        y: 50,
        opacity: 0.8,
        ease: 'none'
    });
}

// Function to initialize page-specific scripts and features
function initPageSpecificScripts() {
    // Mobile menu functionality
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Animate hamburger to X
            const bars = mobileMenu.querySelectorAll('.bar');
            if (mobileMenu.classList.contains('active')) {
                gsap.to(bars[0], { rotate: 45, y: 9, duration: 0.3 });
                gsap.to(bars[1], { opacity: 0, duration: 0.3 });
                gsap.to(bars[2], { rotate: -45, y: -9, duration: 0.3 });
            } else {
                gsap.to(bars[0], { rotate: 0, y: 0, duration: 0.3 });
                gsap.to(bars[1], { opacity: 1, duration: 0.3 });
                gsap.to(bars[2], { rotate: 0, y: 0, duration: 0.3 });
            }
        });
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                mobileMenu.click();
            }
        });
    });

    // Set up hover effects for tool cards
    document.querySelectorAll('.tool-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -10,
                boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1)',
                duration: 0.3,
                ease: 'power2.out'
            });

            // Animate icon
            const icon = card.querySelector('.tool-icon i');
            gsap.to(icon, {
                scale: 1.1,
                duration: 0.3,
                ease: 'back.out'
            });

            // Animate link arrow
            const arrow = card.querySelector('.tool-link i');
            gsap.to(arrow, {
                x: 5,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                duration: 0.3,
                ease: 'power2.out'
            });

            // Reset icon
            const icon = card.querySelector('.tool-icon i');
            gsap.to(icon, {
                scale: 1,
                duration: 0.3,
                ease: 'back.out'
            });

            // Reset link arrow
            const arrow = card.querySelector('.tool-link i');
            gsap.to(arrow, {
                x: 0,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// Export function to window scope to make it accessible to other scripts
window.loadAnimations = function () {
    setupScrollAnimations();
    initPageSpecificScripts();
};

// Initial setup
setupScrollAnimations();
initPageSpecificScripts();