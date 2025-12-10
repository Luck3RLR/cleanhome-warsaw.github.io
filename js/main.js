// ============================================
// MAIN JAVASCRIPT FILE
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // ============================================
    // NAVIGATION
    // ============================================

    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');

    // Initialize navigation position
    function initNavPosition() {
        if (window.scrollY === 0) {
            mainNav.classList.add('at-top');
            mainNav.classList.remove('scrolled');
        } else {
            mainNav.classList.remove('at-top');
            mainNav.classList.add('scrolled');
        }
    }

    initNavPosition();

    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            navLinksContainer.classList.toggle('active');
            this.classList.toggle('active');
            this.setAttribute('aria-expanded', this.classList.contains('active'));
        });
    }

    // Close menu when clicking on link
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinksContainer.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!mainNav.contains(e.target) && navLinksContainer.classList.contains('active')) {
            navLinksContainer.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // ============================================
    // PHONE NUMBER COPY FUNCTIONALITY
    // ============================================

    const phoneButton = document.getElementById('phoneButton');
    const copyNotification = document.getElementById('copyNotification');

    function copyPhoneNumber() {
        const phoneNumber = document.getElementById('phoneNumber').textContent;

        navigator.clipboard.writeText(phoneNumber).then(() => {
            showCopyNotification('Number copied to clipboard!');
        }).catch(err => {
            console.error('Error copying:', err);
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = phoneNumber;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);

            showCopyNotification('Number copied!');
        });
    }

    function showCopyNotification(message) {
        copyNotification.textContent = message;
        copyNotification.classList.add('show');

        // Visual feedback for button
        if (phoneButton) {
            phoneButton.style.background = '#4CAF50';
            setTimeout(() => {
                phoneButton.style.background = '';
            }, 1000);
        }

        // Hide notification after 3 seconds
        setTimeout(() => {
            copyNotification.classList.remove('show');
        }, 3000);
    }

    if (phoneButton) {
        phoneButton.addEventListener('click', copyPhoneNumber);

        // Keyboard support for phone button
        phoneButton.addEventListener('keypress', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                copyPhoneNumber();
            }
        });
    }

    // ============================================
    // SMOOTH SCROLLING
    // ============================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate offset considering fixed navigation
                const navHeight = mainNav.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - navHeight - 20;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update active link in navigation
                navLinks.forEach(link => link.classList.remove('active'));
                this.classList.add('active');

                // Close mobile menu if open
                if (navLinksContainer.classList.contains('active')) {
                    navLinksContainer.classList.remove('active');
                    if (mobileMenuBtn) {
                        mobileMenuBtn.classList.remove('active');
                        mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    }
                }
            }
        });
    });

    // ============================================
    // STICKY NAVIGATION WITH SCROLL
    // ============================================

    let lastScrollTop = 0;
    const navOffset = 30;

    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Update navigation state
        if (scrollTop === 0) {
            mainNav.classList.add('at-top');
            mainNav.classList.remove('scrolled');
            mainNav.style.top = `${navOffset}px`;
        } else if (scrollTop > 100) {
            mainNav.classList.remove('at-top');
            mainNav.classList.add('scrolled');

            // Hide navigation on scroll down for mobile
            if (window.innerWidth <= 768) {
                if (scrollTop > lastScrollTop && scrollTop > 200) {
                    mainNav.style.top = '-100px';
                } else {
                    mainNav.style.top = '15px';
                }
            } else {
                mainNav.style.top = '20px';
            }
        } else {
            mainNav.classList.remove('scrolled');
            mainNav.classList.add('at-top');
            mainNav.style.top = `${navOffset - scrollTop * 0.1}px`;
        }

        lastScrollTop = scrollTop;

        // Highlight active section
        highlightActiveSection();
    });

    // ============================================
    // ACTIVE SECTION HIGHLIGHTING
    // ============================================

    function highlightActiveSection() {
        let currentSection = '';
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // ============================================
    // FORM HANDLING
    // ============================================

    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const submitButton = this.querySelector('.submit-button');
            const originalText = submitButton.textContent;

            // Get form data
            const name = sanitizeInput(this.name.value.trim());
            const contact = sanitizeInput(this.contact.value.trim());
            const message = sanitizeInput(this.message.value.trim());

            // Validation
            if (!name || name.length < 2) {
                showNotification('Please enter a valid name (minimum 2 characters).', 'error');
                return;
            }

            if (!contact) {
                showNotification('Please enter your phone number or email.', 'error');
                return;
            }

            if (!validateEmail(contact) && !validatePhone(contact)) {
                showNotification('Please enter a valid phone number or email address.', 'error');
                return;
            }

            if (!message || message.length < 10) {
                showNotification('Please enter a message (minimum 10 characters).', 'error');
                return;
            }

            try {
                // Show loading state
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;

                // For now, simulate sending
                await new Promise(resolve => setTimeout(resolve, 1500));

                // Show success message
                showNotification('Thank you! Your message has been sent. We will contact you within 2 hours.', 'success');

                // Reset form
                contactForm.reset();

            } catch (error) {
                console.error('Error:', error);
                showNotification('Sorry, there was an error. Please try again or call us.', 'error');
            } finally {
                // Restore button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        });
    }

    // ============================================
    // HELPER FUNCTIONS
    // ============================================

    function sanitizeInput(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function validatePhone(phone) {
        const re = /^[\+]?[0-9\s\-\(\)]+$/;
        return re.test(String(phone));
    }

    function showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `global-notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            border-radius: 5px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 400px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        `;

        document.body.appendChild(notification);

        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // ============================================
    // LAZY LOADING IMAGES
    // ============================================

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');

                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                    }

                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.1
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // ADD GLOBAL STYLES FOR NOTIFICATIONS
    // ============================================

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .global-notification {
            font-family: inherit;
            font-size: 0.9rem;
            line-height: 1.4;
        }
    `;
    document.head.appendChild(style);

});