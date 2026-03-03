// ============================================
// MOBILE NAVIGATION TOGGLE
// ============================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Toggle icon
    const icon = navToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking on a nav link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================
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

// Observe all sections and cards
const animatedElements = document.querySelectorAll(
    '.service-card, .pricing-card, .contact-item, .about-content'
);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// CONTACT FORM HANDLING WITH VALIDATION
// ============================================
const contactForm = document.getElementById('contactForm');

// Real-time validation
const formInputs = contactForm.querySelectorAll('input, select, textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
            validateField(input);
        }
    });
});

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Remove previous error
    field.classList.remove('error');
    const existingError = field.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }

    // Display error
    if (!isValid) {
        field.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = errorMessage;
        errorDiv.style.cssText = 'color: #ef4444; font-size: 0.85rem; margin-top: 0.3rem;';
        field.parentElement.appendChild(errorDiv);
    }

    return isValid;
}

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    let isFormValid = true;
    formInputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });

    if (!isFormValid) {
        showNotification('Please fill in all fields correctly', 'error');
        return;
    }
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();
    
    // Create formatted WhatsApp message
    const whatsappMessage = `
🚗 *NEW INQUIRY - Phunzo & Theo Driving School* 🚗

👤 *Name:* ${name}
📧 *Email:* ${email}
📞 *Phone:* ${phone}
🎓 *Service:* ${service}

💬 *Message:*
${message}

---
_Sent via website contact form_
    `.trim();
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // WhatsApp number (remove spaces and special characters)
    const whatsappNumber = '27791492388';
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening WhatsApp...';
    submitBtn.disabled = true;
    
    // Open WhatsApp after a brief delay
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
        
        // Show success message
        showNotification('✓ Message sent to WhatsApp!', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Reset button
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }, 500);
});

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style based on type
    const styles = {
        success: 'background: #10b981; color: white;',
        error: 'background: #ef4444; color: white;',
        info: 'background: #3b82f6; color: white;'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        ${styles[type]}
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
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
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add to body
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ============================================
// PHONE NUMBER CLICK TO CALL
// ============================================
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth > 768) {
            // On desktop, copy number to clipboard
            e.preventDefault();
            const phoneNumber = link.textContent;
            
            navigator.clipboard.writeText(phoneNumber).then(() => {
                showNotification(`Phone number ${phoneNumber} copied to clipboard!`, 'success');
            }).catch(() => {
                // Fallback: allow default click behavior
                window.location.href = link.href;
            });
        }
        // On mobile, allow default click-to-call behavior
    });
});

// ============================================
// LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// ACTIVE NAV LINK HIGHLIGHTING
// ============================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.style.color = '#1e40af';
                navLink.style.fontWeight = '700';
            } else {
                navLink.style.color = '#1f2937';
                navLink.style.fontWeight = '500';
            }
        }
    });
});

// ============================================
// PRICING CARD INTERACTION
// ============================================
const pricingCards = document.querySelectorAll('.pricing-card');

pricingCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        pricingCards.forEach(otherCard => {
            if (otherCard !== card) {
                otherCard.style.opacity = '0.7';
            }
        });
    });
    
    card.addEventListener('mouseleave', () => {
        pricingCards.forEach(otherCard => {
            otherCard.style.opacity = '1';
        });
    });
});

// ============================================
// SERVICE CARD TRACKING
// ============================================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        const serviceName = card.querySelector('h3').textContent;
        console.log(`User interested in: ${serviceName}`);
        
        // Could integrate analytics here
        // gtag('event', 'service_card_click', { service: serviceName });
    });
});

// ============================================
// CONSOLE BRANDING
// ============================================
console.log('%c🚗 Phunzo and Theo Enterprise Driving School', 'font-size: 20px; font-weight: bold; color: #1e40af;');
console.log('%cWebsite designed with ❤️ by MPL AI', 'font-size: 14px; color: #0ea5e9;');
console.log('%cwww.mplai.co.za', 'font-size: 12px; color: #10b981; font-weight: bold;');
console.log('%cContact: 079 149 2388 | 064 931 5653', 'font-size: 12px; color: #6b7280;');

// ============================================
// FLOATING WHATSAPP BUTTON
// ============================================
window.addEventListener('load', () => {
    // Create floating WhatsApp button
    const floatingWhatsApp = document.createElement('a');
    floatingWhatsApp.href = 'https://wa.me/27791492388?text=Hi%2C%20I%27m%20interested%20in%20your%20driving%20school%20services';
    floatingWhatsApp.target = '_blank';
    floatingWhatsApp.className = 'floating-whatsapp';
    floatingWhatsApp.innerHTML = '<i class="fab fa-whatsapp"></i>';
    floatingWhatsApp.setAttribute('aria-label', 'Chat on WhatsApp');
    
    // Add styles
    floatingWhatsApp.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 60px;
        height: 60px;
        background: #25d366;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 30px;
        box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
        z-index: 999;
        transition: all 0.3s ease;
        animation: pulse 2s infinite;
    `;
    
    // Add pulse animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        .floating-whatsapp:hover {
            transform: scale(1.15) !important;
            box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6) !important;
        }
        @media (max-width: 768px) {
            .floating-whatsapp {
                bottom: 20px !important;
                right: 20px !important;
                width: 55px !important;
                height: 55px !important;
                font-size: 28px !important;
            }
        }
        .error {
            border-color: #ef4444 !important;
            background: #fef2f2 !important;
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(floatingWhatsApp);
    
    // Hide button when at footer
    window.addEventListener('scroll', () => {
        const footer = document.querySelector('.footer');
        const footerTop = footer.offsetTop;
        const scrollPosition = window.pageYOffset + window.innerHeight;
        
        if (scrollPosition >= footerTop) {
            floatingWhatsApp.style.opacity = '0';
            floatingWhatsApp.style.pointerEvents = 'none';
        } else {
            floatingWhatsApp.style.opacity = '1';
            floatingWhatsApp.style.pointerEvents = 'auto';
        }
    });
});
