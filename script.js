

const modal = document.getElementById('signupModal');

function openModal() {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

window.onclick = function (event) {
    if (event.target == modal) {
        closeModal();
    }
}


function showAlert(type, message) {
    const alertContainer = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert ${type}`;
    alert.innerHTML = `
        <span>${message}</span>
        <span class="alert-close" onclick="this.parentElement.remove()">×</span>
    `;
    alertContainer.appendChild(alert);

    // Auto-remove after 4 seconds
    setTimeout(() => {
        alert.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => alert.remove(), 300);
    }, 4000);
}

// ================================
// FORM SUBMISSION
// ================================

function handleSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;

    // Validate form
    if (!name || !email || !phone || !address) {
        showAlert('error', 'Please fill in all fields');
        return;
    }

    // Close modal and reset form
    closeModal();
    document.getElementById('signupForm').reset();

    // Show success message
    showAlert('success', `Welcome ${name}! Check your email at ${email} for special offers.`);
}

// ================================
// MOBILE MENU
// ================================

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

function closeMobileMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ================================
// SMOOTH SCROLLING
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const headerOffset = 70;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(card);
});

// Observe special cards
document.querySelectorAll('.special-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(card);
});

// ================================
// RESPONSIVE IMAGE LOADING
// ================================

// Check if image loading is necessary and optimize for different screen sizes
function optimizeImages() {
    const heroImage = document.querySelector('.hero-image');
    const aboutImage = document.querySelector('.about-image img');
    
    if (window.innerWidth <= 768) {
        if (heroImage && !heroImage.dataset.mobile) {
            // Mobile optimization - you can change image sources here
            heroImage.dataset.mobile = 'true';
        }
    }
}

// Call on page load and window resize
window.addEventListener('load', optimizeImages);
window.addEventListener('resize', optimizeImages);

// ================================
// FORM INPUT VALIDATION
// ================================

const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
        // Only allow numbers, spaces, and common phone symbols
        this.value = this.value.replace(/[^\d\s\-\+\(\)]/g, '');
    });
}

const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function (e) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailRegex.test(this.value)) {
            // Optional: Add visual feedback
            this.style.borderColor = '#f44336';
        } else {
            this.style.borderColor = '#ddd';
        }
    });
}


window.addEventListener('scroll', function () {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});


document.querySelectorAll('.btn-primary, .order-btn, .submit-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        // Only add loading state for order buttons, not for navigation
        if (this.classList.contains('order-btn')) {
            const originalText = this.textContent;
            this.textContent = 'Processing...';
            this.disabled = true;
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
            }, 1500);
        }
    });
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});


const modalInputs = document.querySelectorAll('.modal-content input');
if (modalInputs.length > 0) {
    modalInputs[0].addEventListener('focus', function () {
        // First input gets focus when modal opens
    });
}



document.addEventListener('DOMContentLoaded', function () {
   
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Add active class to nav menu links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === '#home') {
            link.classList.add('active');
        }
    });
});