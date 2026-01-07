// ========================================
// RYZE.AI - Main JavaScript File
// ========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Ryze.AI Website Loaded Successfully! 🚀');
    
    // Initialize all functions
    initMobileMenu();
    initPricingToggle();
    initScrollEffects();
    initCTAButtons();
    initAnimations();
});

// ========================================
// Mobile Navigation Menu
// ========================================
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = hamburger.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

// ========================================
// Pricing Toggle (Monthly/Yearly)
// ========================================
function initPricingToggle() {
    const billingToggle = document.getElementById('billingToggle');
    
    if (billingToggle) {
        billingToggle.addEventListener('change', function() {
            const monthlyPrices = document.querySelectorAll('.monthly-price');
            const yearlyPrices = document.querySelectorAll('.yearly-price');
            
            if (this.checked) {
                // Show yearly prices
                monthlyPrices.forEach(price => price.style.display = 'none');
                yearlyPrices.forEach(price => price.style.display = 'inline');
            } else {
                // Show monthly prices
                monthlyPrices.forEach(price => price.style.display = 'inline');
                yearlyPrices.forEach(price => price.style.display = 'none');
            }
        });
    }
}

// ========================================
// Scroll Effects (Sticky Header, Fade-in)
// ========================================
function initScrollEffects() {
    const header = document.querySelector('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add shadow to header on scroll
        if (currentScroll > 50) {
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Fade-in animation for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all feature cards, testimonial cards, etc.
    const animatedElements = document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card, .feature-detail');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ========================================
// CTA Button Actions
// ========================================
function initCTAButtons() {
    // Book a Demo buttons
    const demoButtons = document.querySelectorAll('.btn-demo, .btn:contains("Book a Demo")');
    demoButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('📞 Thank you for your interest! A demo will be scheduled shortly.\n\nOur sales team will contact you within 24 hours.');
        });
    });
    
    // Get Started / Start Free Trial buttons
    const startButtons = document.querySelectorAll('button');
    startButtons.forEach(btn => {
        const btnText = btn.textContent.trim();
        if (btnText.includes('Get Started') || btnText.includes('Start Free Trial')) {
            btn.addEventListener('click', function() {
                alert('🎉 Welcome to Ryze.AI!\n\nYour 14-day free trial is starting.\n\nRedirecting to signup page...');
            });
        } else if (btnText.includes('Contact Sales')) {
            btn.addEventListener('click', function() {
                alert('📧 Contact Sales\n\nEmail: sales@ryze.ai\nPhone: +91-1800-123-4567\n\nOur team will get back to you within 24 hours!');
            });
        }
    });
}

// ========================================
// Additional Animations
// ========================================
function initAnimations() {
    // Animate stats on homepage
    const stats = document.querySelectorAll('.stat h3');
    stats.forEach(stat => {
        const finalValue = stat.textContent;
        animateValue(stat, finalValue);
    });
    
    // Add hover effect to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// Utility: Animate Number Values
// ========================================
function animateValue(element, finalValue) {
    // Check if the element is in viewport first
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Extract number from string (e.g., "50K+" -> 50)
                const numMatch = finalValue.match(/\d+/);
                if (numMatch) {
                    const number = parseInt(numMatch[0]);
                    const suffix = finalValue.replace(number, '');
                    let current = 0;
                    const increment = number / 50; // 50 steps
                    const duration = 2000; // 2 seconds
                    const stepTime = duration / 50;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= number) {
                            element.textContent = number + suffix;
                            clearInterval(timer);
                        } else {
                            element.textContent = Math.floor(current) + suffix;
                        }
                    }, stepTime);
                }
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(element);
}

// ========================================
// FAQ Accordion (if needed in future)
// ========================================
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('h4');
        if (question) {
            question.style.cursor = 'pointer';
            question.addEventListener('click', function() {
                const answer = item.querySelector('p');
                if (answer) {
                    answer.style.display = answer.style.display === 'none' ? 'block' : 'none';
                }
            });
        }
    });
}

// ========================================
// Form Validation (for future contact forms)
// ========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ========================================
// Scroll to Top Button
// ========================================
function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 999;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    scrollBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// Initialize scroll to top button
initScrollToTop();

// ========================================
// Performance Optimization
// ========================================
// Lazy load images (if images are added later)
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ========================================
// Console Easter Egg
// ========================================
console.log('%c🚀 Ryze.AI ', 'color: #6366f1; font-size: 24px; font-weight: bold;');
console.log('%cBuilt with ❤️ for NavGurukul Internship', 'color: #ec4899; font-size: 14px;');
console.log('%cInterested in joining our team? Email: careers@ryze.ai', 'color: #10b981; font-size: 12px;');
