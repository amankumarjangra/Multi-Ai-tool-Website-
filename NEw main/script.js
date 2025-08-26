document.addEventListener('DOMContentLoaded', () => {
    // Initialize GSAP with ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger, TextPlugin);

    // Wait for all resources to load before starting animations
    window.addEventListener('load', () => {
        initWelcomeOverlay();
        initAnimations();
        initNavbar();
    });

    // Mobile menu toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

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
});

// Welcome Overlay Animation
function initWelcomeOverlay() {
    const messages = [
        "Welcome to ",
        "AiToolsrk.com",

    ];

    const textElement = document.getElementById("dynamicText");
    let index = 0;

    function animateMessage() {
        textElement.textContent = messages[index];

        gsap.fromTo(textElement,
            {
                opacity: 0,
                y: 50,
                backgroundSize: "200% 200%",
                backgroundPosition: "0% 50%"
            },
            {
                opacity: 1,
                y: 0,
                duration: 1.0,
                ease: "power2.out",
                backgroundPosition: "100% 50%",
                onComplete: () => {
                    gsap.to(textElement, {
                        opacity: 0,
                        y: -50,
                        duration: 1.0,
                        ease: "power2.in",
                        delay: 1.5,
                        onComplete: () => {
                            index = (index + 1) % messages.length;
                            if (index === 0) {
                                // After completing all messages, fade out the overlay
                                gsap.to('.welcome-overlay', {
                                    opacity: 0,
                                    duration: 1.2,
                                    ease: "power3.inOut",
                                    onComplete: () => {
                                        document.querySelector('.welcome-overlay').style.display = 'none';
                                    }
                                });
                            } else {
                                gsap.set(textElement, { y: 50 });
                                animateMessage();
                            }
                        }
                    });
                }
            }
        );
    }

    // Start the animation
    animateMessage();
}

// Navbar Scroll Effect
function initNavbar() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Initialize GSAP Animations
function initAnimations() {
    // Hero section animations
    gsap.to('.title', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.3
    });

    gsap.to('.subtitle', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.5
    });

    gsap.to('.cta-buttons', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.7
    });

    // Tools section header animations
    gsap.to('.section-header h2', {
        scrollTrigger: {
            trigger: '.section-header',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.to('.section-header p', {
        scrollTrigger: {
            trigger: '.section-header',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
    });

    // Tool card animations
    const toolCards = document.querySelectorAll('.tool-card');
    toolCards.forEach((card, index) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.1 * index
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.click();
            }
        });
    });

    // Add SVG animations
    const mainTimeline = gsap.timeline({
        repeat: -1,
        ease: "none"
    });

    // Rotate outer orbit
    mainTimeline.to(".orbit", {
        rotation: 360,
        transformOrigin: "center center",
        duration: 20,
        ease: "none",
        repeat: -1
    });

    // Rotate tool icons in opposite direction
    gsap.to(".tool-icons", {
        rotation: -360,
        transformOrigin: "center center",
        duration: 20,
        ease: "none",
        repeat: -1
    });

    // Pulsing animation for center circle
    gsap.to(".center", {
        scale: 1.1,
        transformOrigin: "center center",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });

    // Connection lines animation
    gsap.fromTo(".connections line",
        { strokeDasharray: 200, strokeDashoffset: 200 },
        {
            strokeDashoffset: 0,
            duration: 2,
            stagger: 0.2,
            ease: "power2.out"
        }
    );

    // Add hover effects on icon circles
    document.querySelectorAll('.icon-bg').forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            gsap.to(icon, {
                scale: 1.2,
                duration: 0.3,
                transformOrigin: "center center",
                ease: "back.out(1.7)"
            });
        });

        icon.addEventListener('mouseleave', () => {
            gsap.to(icon, {
                scale: 1,
                duration: 0.3,
                transformOrigin: "center center",
                ease: "back.out(1.7)"
            });
        });
    });

    // Add watermark animation
    gsap.from('.owner-watermark', {
        scrollTrigger: {
            trigger: '.footer-bottom',
            start: 'top bottom',
            end: 'bottom bottom',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: 20,
        duration: 0.8,
        ease: 'power2.out'
    });

    // Footer hover image effect
    document.querySelectorAll('.footer-column').forEach(function (column) {
        const img = column.querySelector('img');

        column.addEventListener("mouseenter", function () {
            img.style.opacity = 1;
        });

        column.addEventListener("mouseleave", function () {
            img.style.opacity = 0;
        });

        column.addEventListener("mousemove", function (e) {
            const rect = column.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            img.style.left = x + "px";
            img.style.top = y + "px";
        });
    });

    // Footer mouse follower animation
    const footer = document.querySelector('.footer');
    const followerImg = document.querySelector('.footer-mouse-follower img');

    footer.addEventListener('mouseenter', () => {
        followerImg.style.opacity = '1';
    });

    footer.addEventListener('mouseleave', () => {
        followerImg.style.opacity = '0';
    });

    footer.addEventListener('mousemove', (e) => {
        const rect = footer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        followerImg.style.left = x + 'px';
        followerImg.style.top = y + 'px';
    });

    // Why Choose Us Section Animations
    gsap.from(".why-choose-header h2", {
        opacity: 0,
        y: 20,
        duration: 1,
        scrollTrigger: {
            trigger: ".why-choose-header",
            start: "top 80%"
        }
    });

    gsap.from(".why-choose-header p", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.2,
        scrollTrigger: {
            trigger: ".why-choose-header",
            start: "top 80%"
        }
    });

    gsap.from(".benefit-card", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
            trigger: ".benefits-grid",
            start: "top 80%"
        }
    });

    // Benefit icon rotation animation
    document.querySelectorAll('.benefit-icon i').forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            gsap.to(icon, {
                rotation: 360,
                duration: 0.6,
                ease: "power1.out"
            });
        });

        icon.addEventListener('mouseleave', () => {
            gsap.set(icon, { rotation: 0 });
        });
    });

    // Why Choose Us Section animations
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".why-choose-header", {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: ".why-choose-section",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    gsap.from(".benefit-card", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
            trigger: ".benefits-grid",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    gsap.from(".why-choose-header h2", {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: ".why-choose-section",
            start: "top 80%"
        }
    });

    gsap.from(".why-choose-header p", {
        y: 30,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: ".why-choose-section",
            start: "top 80%"
        },
        delay: 0.2
    });

    gsap.from(".benefit-card", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
            trigger: ".benefits-grid",
            start: "top 80%"
        }
    });
}

// Mouse follower animation
const footer = document.querySelector('.footer');
const followerImg = document.querySelector('.mouse-follower img');
let footerRect;

function updateMousePosition(e) {
    if (!footerRect) return;

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // Check if mouse is within footer bounds
    if (mouseY >= footerRect.top && mouseY <= footerRect.bottom) {
        followerImg.style.opacity = '1';
        followerImg.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    } else {
        followerImg.style.opacity = '0';
    }
}

// Update footer position on scroll
function updateFooterPosition() {
    footerRect = footer.getBoundingClientRect();
}

// Event listeners
window.addEventListener('mousemove', updateMousePosition);
window.addEventListener('scroll', updateFooterPosition);
window.addEventListener('resize', updateFooterPosition);

// Initial position update
updateFooterPosition();

document.addEventListener('DOMContentLoaded', function () {
    const footer = document.querySelector('.footer');
    const follower = document.querySelector('#mouse-follower img');
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    function animate() {
        // Smooth interpolation
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        if (follower) {
            follower.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
        }

        requestAnimationFrame(animate);
    }

    footer.addEventListener('mousemove', (e) => {
        const footerRect = footer.getBoundingClientRect();

        if (e.clientY >= footerRect.top && e.clientY <= footerRect.bottom) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            follower.classList.add('active');
        } else {
            follower.classList.remove('active');
        }
    });

    footer.addEventListener('mouseleave', () => {
        follower.classList.remove('active');
    });

    // Start animation loop
    animate();
});

document.addEventListener('DOMContentLoaded', function () {
    const footer = document.querySelector('.footer');
    const circle = document.querySelector('.mouse-follower .circle');
    let mouseX = 0;
    let mouseY = 0;

    // Initialize GSAP
    gsap.set(circle, {
        xPercent: -50,
        yPercent: -50
    });

    // Smooth follow animation
    gsap.ticker.add(() => {
        const footerRect = footer.getBoundingClientRect();

        if (mouseY >= footerRect.top && mouseY <= footerRect.bottom) {
            circle.classList.add('active');
            gsap.to(circle, {
                duration: 0.5,
                x: mouseX,
                y: mouseY,
                ease: "power2.out"
            });
        } else {
            circle.classList.remove('active');
        }
    });

    // Track mouse movement
    footer.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Handle hover effects on text elements
    const textElements = footer.querySelectorAll('h4, p, a, span');
    textElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            gsap.to(circle, {
                duration: 0.3,
                scale: 1.6,
                ease: "elastic.out(1, 0.3)"
            });
        });

        element.addEventListener('mouseleave', () => {
            gsap.to(circle, {
                duration: 0.3,
                scale: 1,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const cursor = document.querySelector('.cursor');
    const footer = document.querySelector('.footer');
    const footerText = footer.querySelectorAll('h4, p, a, span');

    function updateCursor(e) {
        const footerRect = footer.getBoundingClientRect();

        if (e.clientY >= footerRect.top && e.clientY <= footerRect.bottom) {
            cursor.classList.add('active');
            cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        } else {
            cursor.classList.remove('active');
        }
    }

    // Cursor movement
    document.addEventListener('mousemove', updateCursor);

    // Text hover effect
    footerText.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('text-hover');
        });
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('text-hover');
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const cursor = document.querySelector('.cursor');
    const footer = document.querySelector('.footer');
    const footerElements = footer.querySelectorAll('h4, p, a, li, span');

    // Set initial cursor properties with GSAP
    gsap.set(cursor, {
        opacity: 0,
        scale: 0
    });

    // Create smooth cursor movement
    let xTo = gsap.quickTo(cursor, "left", { duration: 0.3, ease: "power3" }),
        yTo = gsap.quickTo(cursor, "top", { duration: 0.3, ease: "power3" });

    // Mouse move handler
    footer.addEventListener('mousemove', e => {
        const footerRect = footer.getBoundingClientRect();

        if (e.clientY >= footerRect.top && e.clientY <= footerRect.bottom) {
            xTo(e.clientX);
            yTo(e.clientY);
            gsap.to(cursor, {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        }
    });

    // Mouse leave handler
    footer.addEventListener('mouseleave', () => {
        gsap.to(cursor, {
            opacity: 0,
            scale: 0,
            duration: 0.5,
            ease: "power2.out"
        });
    });

    // Text hover effects
    footerElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            gsap.to(cursor, {
                scale: 1.5,
                duration: 0.3,
                ease: "elastic.out(1, 0.3)"
            });
        });

        element.addEventListener('mouseleave', () => {
            gsap.to(cursor, {
                scale: 1,
                duration: 0.3,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const cursor = document.querySelector('.cursor');
    const footer = document.querySelector('.footer');

    function updateCursor(e) {
        const footerRect = footer.getBoundingClientRect();

        if (e.clientY >= footerRect.top && e.clientY <= footerRect.bottom) {
            cursor.style.opacity = '1';
            cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        } else {
            cursor.style.opacity = '0';
        }
    }

    footer.addEventListener('mousemove', updateCursor);
    footer.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
});

