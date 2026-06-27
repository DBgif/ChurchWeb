// Main.js - Enhanced Functionality - FULL PRODUCTION VERSION
document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // 1. PRELOADER
    // ========================================
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 500);
    });

    // ========================================
    // 2. MOBILE MENU - PERFECT TOGGLE
    // ========================================
    const menuIcon = document.getElementById('menu-icon');
    const navlist = document.querySelector('.navlist');
    
    menuIcon.addEventListener('click', () => {
        // Toggle between menu and X icons
        menuIcon.classList.toggle('bx-x');
        menuIcon.classList.toggle('bx-menu');
        navlist.classList.toggle('open');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navlist.classList.remove('open');
            menuIcon.classList.remove('bx-x');
            menuIcon.classList.add('bx-menu');
        });
    });

    // ========================================
    // 3. ACTIVE NAV HIGHLIGHT
    // ========================================
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section, .marketing');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id') || '';
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ========================================
    // 4. AOS ANIMATIONS
    // ========================================
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic'
    });

    // ========================================
    // 5. SMOOTH SCROLLING WITH HEADER OFFSET
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = 80; // Matches CSS padding-top
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // 6. BACK TO TOP BUTTON
    // ========================================
    const backToTop = document.querySelector('.back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    // ========================================
    // 7. CAROUSEL AUTO-PAUSE ON HOVER
    // ========================================
    const carousel = document.querySelector('#myCarousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', () => {
            const bootstrapCarousel = bootstrap.Carousel.getInstance(carousel);
            if (bootstrapCarousel) {
                bootstrapCarousel.pause();
            }
        });
        
        carousel.addEventListener('mouseleave', () => {
            const bootstrapCarousel = bootstrap.Carousel.getInstance(carousel);
            if (bootstrapCarousel) {
                bootstrapCarousel.cycle();
            }
        });
    }

    // ========================================
    // 8. HEADER SHRINK ON SCROLL
    // ========================================
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(15, 15, 15, 0.98)';
            header.style.padding = '0.8rem 5%';
            header.style.backdropFilter = 'blur(25px)';
        } else {
            header.style.background = 'rgba(15, 15, 15, 0.95)';
            header.style.padding = '1rem 5%';
            header.style.backdropFilter = 'blur(20px)';
        }
    });

    // ========================================
    // 9. FLOATING SOCIAL HOVER ANIMATIONS
    // ========================================
    document.querySelectorAll('.floating-social a').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-10px) rotate(5deg)';
        });
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) rotate(0deg)';
        });
    });

    // ========================================
    // 10. SERVICE CARDS HOVER EFFECT
    // ========================================
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ========================================
    // 11. PERF COUNTER (Optional - Remove if not needed)
    // ========================================
    function updatePerfCounter() {
        if ('performance' in window) {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }
    }
    window.addEventListener('load', updatePerfCounter);
});