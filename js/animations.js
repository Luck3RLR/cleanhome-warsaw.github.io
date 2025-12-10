// ============================================
// ANIMATIONS JAVASCRIPT FILE
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ============================================

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe cards for animation
    document.querySelectorAll('.principle-card, .step-card, .service-card, .testimonial-card').forEach(card => {
        observer.observe(card);
    });

    // ============================================
    // HOVER EFFECTS FOR PRINCIPLES AND STEPS
    // ============================================

    // Parallax effect for principle cards
    document.querySelectorAll('.principle-card').forEach(card => {
        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const xPercent = x / rect.width;
            const yPercent = y / rect.height;

            const xAxis = (xPercent - 0.5) * 20;
            const yAxis = (yPercent - 0.5) * 20;

            const icon = this.querySelector('.principle-img');
            if (icon) {
                icon.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg) scale(1.1)`;
            }
        });

        card.addEventListener('mouseleave', function () {
            const icon = this.querySelector('.principle-img');
            if (icon) {
                icon.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
            }
        });
    });

    // ============================================
    // RIPPLE EFFECT FOR BUTTONS
    // ============================================

    document.querySelectorAll('.price-btn, .footer-price-btn, .price-download-btn, .cta-button, .submit-button').forEach(button => {
        button.addEventListener('click', function (e) {
            // Check if button is disabled
            if (this.disabled) return;

            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ============================================
    // STAGGERED ANIMATION FOR CARDS
    // ============================================

    // Stagger animation for steps
    const stepCards = document.querySelectorAll('.step-card');
    stepCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Stagger animation for principles
    const principleCards = document.querySelectorAll('.principle-card');
    principleCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
    });

    // Stagger animation for services
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // ============================================
    // FLOATING ANIMATION FOR PRICE ICON
    // ============================================

    const priceIcon = document.querySelector('.price-icon');
    if (priceIcon) {
        // Add slight random variation to floating animation
        const originalAnimation = priceIcon.style.animation;
        const randomDelay = Math.random() * 2;
        priceIcon.style.animation = `float 3s ease-in-out ${randomDelay}s infinite`;
    }

    // ============================================
    // SERVICE ICON ROTATION ON HOVER
    // ============================================

    document.querySelectorAll('.service-card').forEach(card => {
        const icon = card.querySelector('.service-icon');
        if (icon) {
            card.addEventListener('mouseenter', () => {
                const randomRotation = Math.random() * 20 - 10; // -10 to 10 degrees
                icon.style.transform = `scale(1.3) rotate(${10 + randomRotation}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                icon.style.transform = 'scale(1) rotate(0deg)';
            });
        }
    });

    // ============================================
    // ADD ANIMATION STYLES
    // ============================================

    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .animate-in {
            animation: fadeInUp 0.8s ease forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* Animation for step numbers */
        .step-card:hover .step-number {
            animation: pulse 1s ease infinite;
        }
        
        @keyframes pulse {
            0%, 100% {
                transform: scale(1.2);
            }
            50% {
                transform: scale(1.3);
            }
        }
        
        /* Animation for principle icons */
        .principle-card:hover .principle-img {
            animation: wiggle 0.5s ease;
        }
        
        @keyframes wiggle {
            0%, 100% {
                transform: rotate(0deg);
            }
            25% {
                transform: rotate(5deg);
            }
            75% {
                transform: rotate(-5deg);
            }
        }
        
        /* Hover glow effect */
        .step-card:hover,
        .principle-card:hover,
        .service-card:hover {
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15), 0 0 20px rgba(0, 122, 204, 0.1) !important;
        }
    `;
    document.head.appendChild(animationStyles);

    // ============================================
    // SCROLL PROGRESS INDICATOR
    // ============================================

    // Create scroll progress bar
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    // Update progress on scroll
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });

});