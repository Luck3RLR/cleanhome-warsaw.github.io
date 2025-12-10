// ============================================
// FORM HANDLER JAVASCRIPT FILE
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // GLOBAL FORM HANDLER
    // ============================================

    class FormHandler {
        constructor(formId) {
            this.form = document.getElementById(formId);
            if (!this.form) return;

            this.init();
        }

        init() {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
            this.setupInputValidation();
        }

        setupInputValidation() {
            // Phone number formatting
            const phoneInputs = this.form.querySelectorAll('input[type="tel"]');
            phoneInputs.forEach(input => {
                input.addEventListener('input', (e) => {
                    this.formatPhoneNumber(e.target);
                });
            });

            // Email validation
            const emailInputs = this.form.querySelectorAll('input[type="email"]');
            emailInputs.forEach(input => {
                input.addEventListener('blur', (e) => {
                    this.validateEmail(e.target);
                });
            });
        }

        formatPhoneNumber(input) {
            let value = input.value.replace(/\D/g, '');

            if (value.length > 0) {
                value = value.match(/.{1,3}/g).join(' ');
            }

            input.value = value;
        }

        validateEmail(input) {
            const email = input.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (email && !emailRegex.test(email)) {
                this.showInputError(input, 'Please enter a valid email address');
                return false;
            }

            this.clearInputError(input);
            return true;
        }

        validatePhone(input) {
            const phone = input.value.replace(/\s/g, '');
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{9,}$/;

            if (phone && !phoneRegex.test(phone)) {
                this.showInputError(input, 'Please enter a valid phone number');
                return false;
            }

            this.clearInputError(input);
            return true;
        }

        showInputError(input, message) {
            this.clearInputError(input);

            input.classList.add('error');

            const errorDiv = document.createElement('div');
            errorDiv.className = 'input-error';
            errorDiv.textContent = message;
            errorDiv.style.cssText = `
                color: #f44336;
                font-size: 0.8rem;
                margin-top: 5px;
            `;

            input.parentNode.appendChild(errorDiv);
        }

        clearInputError(input) {
            input.classList.remove('error');

            const existingError = input.parentNode.querySelector('.input-error');
            if (existingError) {
                existingError.remove();
            }
        }

        async handleSubmit(e) {
            e.preventDefault();

            // Validate form
            if (!this.validateForm()) {
                return;
            }

            // Get form data
            const formData = this.getFormData();

            // Show loading state
            const submitButton = this.form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            try {
                // Send form data
                const result = await this.sendFormData(formData);

                if (result.success) {
                    this.showSuccessMessage();
                    this.form.reset();
                } else {
                    this.showErrorMessage(result.message || 'Something went wrong. Please try again.');
                }

            } catch (error) {
                console.error('Form submission error:', error);
                this.showErrorMessage('Network error. Please try again or contact us directly.');

            } finally {
                // Restore button state
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        }

        validateForm() {
            let isValid = true;

            // Required fields
            const requiredFields = this.form.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    this.showInputError(field, 'This field is required');
                    isValid = false;
                }
            });

            // Email validation
            const emailFields = this.form.querySelectorAll('input[type="email"]');
            emailFields.forEach(field => {
                if (field.value.trim() && !this.validateEmail(field)) {
                    isValid = false;
                }
            });

            // Phone validation
            const phoneFields = this.form.querySelectorAll('input[type="tel"]');
            phoneFields.forEach(field => {
                if (field.value.trim() && !this.validatePhone(field)) {
                    isValid = false;
                }
            });

            return isValid;
        }

        getFormData() {
            const formData = new FormData(this.form);
            const data = {};

            for (let [key, value] of formData.entries()) {
                data[key] = value.trim();
            }

            // Add additional data
            data.timestamp = new Date().toISOString();
            data.pageUrl = window.location.href;
            data.userAgent = navigator.userAgent;

            return data;
        }

        async sendFormData(formData) {
            try {
                const response = await fetch('send-email.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams(formData)
                });

                const result = await response.json();
                return result;

            } catch (error) {
                console.error('Error sending form:', error);
                return {
                    success: false,
                    message: 'Network error. Please try again.'
                };
            }
        }

        showSuccessMessage() {
            const successMessage = `
                <div class="form-success">
                    <h3>Thank You!</h3>
                    <p>Your message has been sent successfully. We will contact you within 2 business hours.</p>
                    <button class="close-message">OK</button>
                </div>
            `;

            this.showMessage(successMessage, 'success');
        }

        showErrorMessage(message) {
            const errorMessage = `
                <div class="form-error">
                    <h3>Oops!</h3>
                    <p>${message}</p>
                    <button class="close-message">Try Again</button>
                </div>
            `;

            this.showMessage(errorMessage, 'error');
        }

        showMessage(html, type) {
            // Remove existing messages
            const existingMessages = document.querySelectorAll('.form-message');
            existingMessages.forEach(msg => msg.remove());

            // Create message container
            const messageDiv = document.createElement('div');
            messageDiv.className = `form-message form-${type}`;
            messageDiv.innerHTML = html;

            // Add styles
            messageDiv.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                z-index: 10000;
                max-width: 400px;
                width: 90%;
                text-align: center;
            `;

            // Add overlay
            const overlay = document.createElement('div');
            overlay.className = 'message-overlay';
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.5);
                z-index: 9999;
            `;

            // Add to document
            document.body.appendChild(overlay);
            document.body.appendChild(messageDiv);

            // Add close functionality
            const closeBtn = messageDiv.querySelector('.close-message');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    messageDiv.remove();
                    overlay.remove();
                });
            }

            // Auto-close after 5 seconds for success messages
            if (type === 'success') {
                setTimeout(() => {
                    if (messageDiv.parentNode) {
                        messageDiv.remove();
                        overlay.remove();
                    }
                }, 5000);
            }
        }
    }

    // ============================================
    // INITIALIZE FORM HANDLERS
    // ============================================

    // Contact form
    new FormHandler('contactForm');

    // Complaint form (if exists)
    const complaintForm = document.getElementById('complaintForm');
    if (complaintForm) {
        new FormHandler('complaintForm');
    }

    // ============================================
    // ADDITIONAL FORM FUNCTIONALITY
    // ============================================

    // File upload preview
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function (e) {
            const files = Array.from(e.target.files);
            const previewContainer = document.createElement('div');
            previewContainer.className = 'file-preview';

            files.forEach(file => {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function (e) {
                        const img = document.createElement('img');
                        img.src = e.target.result;
                        img.style.cssText = `
                            max-width: 100px;
                            max-height: 100px;
                            margin: 5px;
                            border-radius: 5px;
                        `;
                        previewContainer.appendChild(img);
                    };
                    reader.readAsDataURL(file);
                } else {
                    const fileDiv = document.createElement('div');
                    fileDiv.textContent = `${file.name} (${(file.size / 1024).toFixed(1)}KB)`;
                    fileDiv.style.cssText = `
                        padding: 5px;
                        background: #f5f5f5;
                        margin: 5px;
                        border-radius: 3px;
                        font-size: 0.8rem;
                    `;
                    previewContainer.appendChild(fileDiv);
                }
            });

            // Insert after input
            const existingPreview = input.parentNode.querySelector('.file-preview');
            if (existingPreview) {
                existingPreview.remove();
            }

            input.parentNode.appendChild(previewContainer);
        });
    });

    // Character counters for textareas
    const textareas = document.querySelectorAll('textarea[maxlength]');
    textareas.forEach(textarea => {
        const maxLength = textarea.getAttribute('maxlength');
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.textContent = `0/${maxLength}`;
        counter.style.cssText = `
            text-align: right;
            font-size: 0.8rem;
            color: var(--text-light);
            margin-top: 5px;
        `;

        textarea.parentNode.appendChild(counter);

        textarea.addEventListener('input', function () {
            const remaining = maxLength - this.value.length;
            counter.textContent = `${this.value.length}/${maxLength}`;

            if (remaining < 50) {
                counter.style.color = '#ff9800';
            } else if (remaining < 10) {
                counter.style.color = '#f44336';
            } else {
                counter.style.color = 'var(--text-light)';
            }
        });
    });

    // Form field focus effects
    const formFields = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');
    formFields.forEach(field => {
        field.addEventListener('focus', function () {
            this.parentNode.classList.add('focused');
        });

        field.addEventListener('blur', function () {
            if (!this.value) {
                this.parentNode.classList.remove('focused');
            }
        });
    });

    // ============================================
    // FORM STYLES
    // ============================================

    const formStyles = document.createElement('style');
    formStyles.textContent = `
        .form-group {
            position: relative;
        }
        
        .form-group.focused label {
            color: var(--primary-color);
            transform: translateY(-10px);
            font-size: 0.8rem;
        }
        
        input.error,
        textarea.error,
        select.error {
            border-color: #f44336 !important;
            background-color: #fff5f5;
        }
        
        .form-success {
            color: #4CAF50;
        }
        
        .form-success h3 {
            color: #4CAF50;
            margin-bottom: 10px;
        }
        
        .form-error {
            color: #f44336;
        }
        
        .form-error h3 {
            color: #f44336;
            margin-bottom: 10px;
        }
        
        .close-message {
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            margin-top: 15px;
            transition: var(--transition);
        }
        
        .close-message:hover {
            background: var(--secondary-color);
        }
        
        .char-counter {
            transition: color 0.3s ease;
        }
        
        .file-preview {
            display: flex;
            flex-wrap: wrap;
            margin-top: 10px;
        }
        
        /* Animation for form messages */
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translate(-50%, -60%);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }
        
        .form-message {
            animation: slideDown 0.3s ease;
        }
        
        /* Loading animation for submit button */
        button[disabled] {
            position: relative;
            color: transparent !important;
        }
        
        button[disabled]:after {
            content: '';
            position: absolute;
            width: 20px;
            height: 20px;
            top: 50%;
            left: 50%;
            margin-left: -10px;
            margin-top: -10px;
            border: 2px solid rgba(255,255,255,0.3);
            border-radius: 50%;
            border-top-color: white;
            animation: spin 1s ease-in-out infinite;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(formStyles);

    // ============================================
    // PRICE LIST DOWNLOAD TRACKING
    // ============================================

    const priceDownloadLinks = document.querySelectorAll('.price-download-btn, .footer-price-btn');
    priceDownloadLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Track download in localStorage
            const downloads = JSON.parse(localStorage.getItem('priceListDownloads') || '[]');
            downloads.push({
                timestamp: new Date().toISOString(),
                page: window.location.href
            });
            localStorage.setItem('priceListDownloads', JSON.stringify(downloads));

            // Analytics event
            if (typeof gtag !== 'undefined') {
                gtag('event', 'download', {
                    'event_category': 'Price List',
                    'event_label': this.textContent.trim()
                });
            }
        });
    });

    // ============================================
    // SERVICE INQUIRY TRACKING
    // ============================================

    const serviceLinks = document.querySelectorAll('.service-link, .cta-button');
    serviceLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Only track if it's a service-related link
            if (this.href.includes('services/') || this.classList.contains('service-link')) {
                const serviceName = this.textContent.trim() || this.getAttribute('aria-label') || 'Unknown Service';

                const inquiries = JSON.parse(localStorage.getItem('serviceInquiries') || '[]');
                inquiries.push({
                    service: serviceName,
                    timestamp: new Date().toISOString(),
                    page: window.location.href
                });
                localStorage.setItem('serviceInquiries', JSON.stringify(inquiries));
            }
        });
    });

});