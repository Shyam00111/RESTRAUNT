// ==================== FORM VALIDATION ====================
document.addEventListener('DOMContentLoaded', function () {
    // Get the reservation form
    const reservationForm = document.getElementById('reservationForm');

    // Bootstrap form validation
    if (reservationForm) {
        reservationForm.addEventListener('submit', function (event) {
            event.preventDefault();
            
            if (!reservationForm.checkValidity()) {
                event.stopPropagation();
                reservationForm.classList.add('was-validated');
            } else {
                
                handleFormSubmit();
            }
        }, false);
    }

 
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10);
            validatePhone();
        });

        phoneInput.addEventListener('blur', validatePhone);
    }

    // Email validation in real-time
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function () {
            validateEmail();
        });
    }

    // Date validation - prevent past dates
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);

        dateInput.addEventListener('change', function () {
            validateDate();
        });
    }

    // Set minimum time
    const timeInput = document.getElementById('time');
    if (timeInput) {
        timeInput.addEventListener('change', function () {
            validateTime();
        });
    }

    // Name validation
    const fullnameInput = document.getElementById('fullname');
    if (fullnameInput) {
        fullnameInput.addEventListener('blur', function () {
            validateFullName();
        });

        fullnameInput.addEventListener('input', function () {
            // Only allow letters and spaces
            this.value = this.value.replace(/[^a-zA-Z\s]/g, '');
        });
    }
});

// ==================== VALIDATION FUNCTIONS ====================

/**
 * Validate full name
 */
function validateFullName() {
    const fullname = document.getElementById('fullname');
    const feedback = fullname.parentElement.querySelector('.invalid-feedback');

    if (fullname.value.trim() === '') {
        fullname.classList.remove('is-valid');
        fullname.classList.add('is-invalid');
        if (feedback) {
            feedback.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>Name is required.';
        }
        return false;
    } else if (fullname.value.trim().split(' ').length < 2) {
        fullname.classList.remove('is-valid');
        fullname.classList.add('is-invalid');
        if (feedback) {
            feedback.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>Please enter your full name (first and last name).';
        }
        return false;
    } else {
        fullname.classList.remove('is-invalid');
        fullname.classList.add('is-valid');
        return true;
    }
}

/**
 * Validate email address
 */
function validateEmail() {
    const email = document.getElementById('email');
    const feedback = email.parentElement.querySelector('.invalid-feedback');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.value)) {
        email.classList.remove('is-valid');
        email.classList.add('is-invalid');
        if (feedback) {
            feedback.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>Please enter a valid email address.';
        }
        return false;
    } else {
        email.classList.remove('is-invalid');
        email.classList.add('is-valid');
        return true;
    }
}

/**
 * Validate phone number
 */
function validatePhone() {
    const phone = document.getElementById('phone');
    const feedback = phone.parentElement.querySelector('.invalid-feedback');

    if (phone.value.length !== 10) {
        phone.classList.remove('is-valid');
        phone.classList.add('is-invalid');
        if (feedback) {
            feedback.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>Phone number must be 10 digits.';
        }
        return false;
    } else {
        phone.classList.remove('is-invalid');
        phone.classList.add('is-valid');
        return true;
    }
}

/**
 * Validate date
 */
function validateDate() {
    const date = document.getElementById('date');
    const feedback = date.parentElement.querySelector('.invalid-feedback');
    const selectedDate = new Date(date.value);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (date.value === '') {
        date.classList.remove('is-valid');
        date.classList.add('is-invalid');
        if (feedback) {
            feedback.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>Please select a reservation date.';
        }
        return false;
    } else if (selectedDate < today) {
        date.classList.remove('is-valid');
        date.classList.add('is-invalid');
        if (feedback) {
            feedback.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>You cannot select a past date.';
        }
        return false;
    } else {
        date.classList.remove('is-invalid');
        date.classList.add('is-valid');
        return true;
    }
}

/**
 * Validate time
 */
function validateTime() {
    const time = document.getElementById('time');
    const feedback = time.parentElement.querySelector('.invalid-feedback');
    const timeRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;

    if (!timeRegex.test(time.value)) {
        time.classList.remove('is-valid');
        time.classList.add('is-invalid');
        if (feedback) {
            feedback.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>Please select a valid time.';
        }
        return false;
    } else {
        time.classList.remove('is-invalid');
        time.classList.add('is-valid');
        return true;
    }
}

/**
 * Handle form submission
 */
function handleFormSubmit() {
    const form = document.getElementById('reservationForm');
    
    // Get form data
    const formData = {
        fullname: document.getElementById('fullname').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        guests: document.getElementById('guests').value,
        occasion: document.getElementById('occasion').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    // Show success message
    showSuccessAlert(formData);

    // Reset form after 2 seconds
    setTimeout(() => {
        form.reset();
        form.classList.remove('was-validated');
        clearValidationClasses();
    }, 2000);
}

/**
 * Show success alert
 */
function showSuccessAlert(formData) {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show';
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        <strong>Booking Confirmed!</strong><br>
        Your reservation for ${formData.guests} ${formData.guests == 1 ? 'guest' : 'guests'} on ${formData.date} at ${formData.time} has been received.<br>
        A confirmation email will be sent to ${formData.email}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    // Insert alert at the top of the form
    const form = document.getElementById('reservationForm');
    form.parentElement.insertBefore(alertDiv, form);

    // Auto-dismiss alert after 5 seconds
    setTimeout(() => {
        alertDiv.classList.remove('show');
        setTimeout(() => {
            alertDiv.remove();
        }, 150);
    }, 5000);

    // Log form data (in a real application, this would be sent to a server)
    console.log('Reservation Data:', formData);
}

/**
 * Clear all validation classes
 */
function clearValidationClasses() {
    const inputs = document.querySelectorAll('.form-control, .form-select');
    inputs.forEach(input => {
        input.classList.remove('is-valid', 'is-invalid');
    });
}

// ==================== BACK TO TOP BUTTON ====================
const backToTopButton = document.getElementById('backToTop');

// Show/hide back to top button based on scroll position
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

// Scroll to top smoothly
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== NAVBAR ACTIVE STATE ====================
document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Set active nav link on page load
    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Close navbar when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                document.querySelector('.navbar-toggler').click();
            }
        });
    });
});

// ==================== SMOOTH SCROLL ENHANCEMENT ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 100;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== LAZY LOADING IMAGES ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== ANIMATION ON SCROLL ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `slideInUp 0.6s ease-out forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections for animation
document.querySelectorAll('.dish-card, .card, .list-group-item').forEach(el => {
    observer.observe(el);
});

// ==================== FORM INPUT FOCUS EFFECTS ====================
document.querySelectorAll('.form-control, .form-select').forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.style.transform = 'scale(1.01)';
    });

    input.addEventListener('blur', function () {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// ==================== MOBILE MENU ENHANCEMENTS ====================
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

if (navbarToggler) {
    // Add ripple effect to navbar toggler
    navbarToggler.addEventListener('click', function () {
        this.classList.toggle('active');
    });
}

// Close navbar when clicking outside
document.addEventListener('click', (e) => {
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        if (!e.target.closest('.navbar')) {
            navbarToggler.click();
        }
    }
});

// ==================== UTILITY FUNCTIONS ====================

/**
 * Format currency
 */
function formatCurrency(amount) {
    return '₹' + amount.toFixed(2);
}

/**
 * Get current time
 */
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== PERFORMANCE MONITORING ====================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', function () {
        setTimeout(function () {
            const timings = window.performance.timing;
            const pageLoadTime = timings.loadEventEnd - timings.navigationStart;
            console.log('Page Load Time: ' + pageLoadTime + 'ms');
        }, 0);
    });
}

// ==================== CONSOLE GREETINGS ====================
console.log('%c🍛 Welcome to Maharaja Restaurant 🍛', 'font-size: 20px; color: #FFC107; font-weight: bold;');
console.log('%cAuthentic Indian Cuisine | Book Your Table Now!', 'font-size: 14px; color: #666;');
console.log('%cFor any queries: info@maharajarestaurant.com | +91 9876543210', 'font-size: 12px; color: #999;');
