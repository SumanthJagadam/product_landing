/**
 * Aura Ring Product Landing Page JavaScript Orchestrator
 * Fully ES6 compliant, robust event handling, performance optimized.
 */

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initTheme();
    initStickyHeader();
    initMobileMenu();
    initScrollReveal();
    initSlider();
    initLightbox();
    initStatsCounter();
    initPricingSelection();
    initFAQAccordion();
    initFormValidation();
    initBackToTop();
});

/* ==========================================
   1. PRELOADER / LOADING SCREEN
   ========================================== */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    window.addEventListener('load', () => {
        preloader.classList.add('fade-out');
        // Remove from DOM after transition completes
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    });

    // Fallback if load event takes too long (e.g. 3 seconds)
    setTimeout(() => {
        if (!preloader.classList.contains('fade-out')) {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    }, 3000);
}

/* ==========================================
   2. DARK / LIGHT THEME TOGGLE
   ========================================== */
function initTheme() {
    const themeToggler = document.getElementById('theme-toggler');
    if (!themeToggler) return;

    // Check localStorage first
    const savedTheme = localStorage.getItem('theme');
    // Or check system preference
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }

    themeToggler.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        // Show theme change toast
        showToast(
            isDark ? '<i class="fa-solid fa-moon"></i> Dark mode activated' : '<i class="fa-solid fa-sun"></i> Light mode activated', 
            'info'
        );
    });
}

/* ==========================================
   3. STICKY HEADER & ACTIVE NAV SCROLL
   ========================================== */
function initStickyHeader() {
    const header = document.getElementById('main-header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!header) return;

    // Sticky navbar check
    const checkScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    };

    // Active navigation item highlighting on scroll
    const highlightActiveNav = () => {
        let scrollPosition = window.scrollY + 120; // offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', () => {
        checkScroll();
        highlightActiveNav();
    });

    // Run once on load
    checkScroll();
    highlightActiveNav();
}

/* ==========================================
   4. MOBILE HAMBURGER MENU DRAWER
   ========================================== */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu-bar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    const toggleMenu = () => {
        const isOpen = navMenu.classList.contains('open');
        hamburger.classList.toggle('open');
        navMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', !isOpen);
    };

    hamburger.addEventListener('click', toggleMenu);

    // Close mobile menu when nav link clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            toggleMenu();
        }
    });
}

/* ==========================================
   5. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
   ========================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    if (revealElements.length === 0) return;

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // animate slightly before entering viewport
    });

    revealElements.forEach(element => {
        // Prepare base animations classes
        if (!element.classList.contains('reveal-fade-left') && 
            !element.classList.contains('reveal-zoom-in')) {
            element.classList.add('reveal-fade-up');
        }
        revealObserver.observe(element);
    });
}

/* ==========================================
   6. PRODUCT IMAGE SLIDER (AUTOPLAY + MANUAL)
   ========================================== */
function initSlider() {
    const wrapper = document.getElementById('slider-wrapper-inner');
    const slides = document.querySelectorAll('.slide');
    const btnPrev = document.getElementById('slider-btn-prev');
    const btnNext = document.getElementById('slider-btn-next');
    const dotsContainer = document.getElementById('slider-dots-indicators');
    const dots = document.querySelectorAll('.dot');
    
    if (!wrapper || slides.length === 0) return;

    let currentIndex = 0;
    let autoplayTimer = null;
    const intervalTime = 3000; // 3 seconds

    const updateSlider = () => {
        wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Sync indicators
        dots.forEach((dot, idx) => {
            if (idx === currentIndex) {
                dot.classList.add('active');
                dot.setAttribute('aria-label', `Slide ${idx + 1} of ${slides.length} (Current)`);
            } else {
                dot.classList.remove('active');
                dot.setAttribute('aria-label', `Slide ${idx + 1} of ${slides.length}`);
            }
        });
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    };

    const prevSlide = () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider();
    };

    // Autoplay controller
    const startAutoplay = () => {
        if (!autoplayTimer) {
            autoplayTimer = setInterval(nextSlide, intervalTime);
        }
    };

    const stopAutoplay = () => {
        if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
    };

    // Event Listeners
    btnNext.addEventListener('click', () => {
        nextSlide();
        stopAutoplay();
        startAutoplay(); // Reset timer
    });

    btnPrev.addEventListener('click', () => {
        prevSlide();
        stopAutoplay();
        startAutoplay(); // Reset timer
    });

    // Indicator Dot clicks
    dotsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('dot')) {
            currentIndex = parseInt(e.target.getAttribute('data-index'));
            updateSlider();
            stopAutoplay();
            startAutoplay(); // Reset timer
        }
    });

    // Pause on hover
    const sliderContainer = document.querySelector('.hero-slider-container');
    sliderContainer.addEventListener('mouseenter', stopAutoplay);
    sliderContainer.addEventListener('mouseleave', startAutoplay);

    // Initial setup
    startAutoplay();
}

/* ==========================================
   7. PRODUCT GALLERY LIGHTBOX
   ========================================== */
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img-element');
    const btnClose = document.getElementById('lightbox-btn-close');
    const btnPrev = document.getElementById('lightbox-btn-prev');
    const btnNext = document.getElementById('lightbox-btn-next');
    
    if (galleryItems.length === 0 || !lightbox || !lightboxImg) return;

    let currentIndex = 0;
    const imagesList = Array.from(galleryItems).map(item => item.getAttribute('data-src'));
    const altList = Array.from(galleryItems).map(item => item.querySelector('img').getAttribute('alt'));

    const openLightbox = (index) => {
        currentIndex = index;
        lightboxImg.src = imagesList[currentIndex];
        lightboxImg.alt = altList[currentIndex];
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // prevent scrolling
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // restore scrolling
        // Clear src after fade transition
        setTimeout(() => {
            lightboxImg.src = '';
            lightboxImg.alt = '';
        }, 300);
    };

    const nextImage = () => {
        currentIndex = (currentIndex + 1) % imagesList.length;
        lightboxImg.src = imagesList[currentIndex];
        lightboxImg.alt = altList[currentIndex];
    };

    const prevImage = () => {
        currentIndex = (currentIndex - 1 + imagesList.length) % imagesList.length;
        lightboxImg.src = imagesList[currentIndex];
        lightboxImg.alt = altList[currentIndex];
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    btnClose.addEventListener('click', closeLightbox);
    btnNext.addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });
    btnPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });

    // Close lightbox on click outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
        }
    });
}

/* ==========================================
   8. ANIMATED COUNTERS (INTERSECTION OBSERVER)
   ========================================== */
function initStatsCounter() {
    const statsSection = document.getElementById('stats');
    const counters = document.querySelectorAll('.counter-number');

    if (!statsSection || counters.length === 0) return;

    let hasRun = false;
    const duration = 2000; // 2 seconds

    const countUp = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        const start = 0;
        let startTime = null;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const currentVal = Math.floor(progress * (target - start) + start);
            
            // Format number visual display
            if (target === 10000) {
                element.textContent = currentVal.toLocaleString() + '+';
            } else if (target === 500) {
                element.textContent = currentVal.toLocaleString() + '+';
            } else if (target === 99) {
                element.textContent = currentVal + '%';
            } else if (target === 50) {
                element.textContent = currentVal + '';
            } else {
                element.textContent = currentVal;
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasRun) {
                hasRun = true;
                counters.forEach(counter => countUp(counter));
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    statsObserver.observe(statsSection);
}

/* ==========================================
   9. PRICING SELECTOR & LOCAL STORAGE STATE
   ========================================== */
function initPricingSelection() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    const planButtons = document.querySelectorAll('.select-plan-btn');
    const heroBuyNowBtn = document.getElementById('btn-hero-buy-now');

    if (pricingCards.length === 0) return;

    const selectPlan = (planName) => {
        pricingCards.forEach(card => {
            card.classList.remove('selected-plan');
            const btn = card.querySelector('.select-plan-btn');
            
            // Sync labels
            if (btn.getAttribute('data-plan') === planName) {
                card.classList.add('selected-plan');
                btn.textContent = 'Selected Plan ✔';
                btn.className = 'btn btn-primary select-plan-btn';
            } else {
                // Return to original layout class
                const isRecommended = card.classList.contains('recommended');
                btn.className = isRecommended ? 'btn btn-primary select-plan-btn' : 'btn btn-secondary select-plan-btn';
                btn.textContent = `Choose ${btn.getAttribute('data-plan')}`;
            }
        });

        // Save selection
        localStorage.setItem('selectedPricingPlan', planName);
    };

    planButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plan = e.target.getAttribute('data-plan');
            selectPlan(plan);
            showToast(`<i class="fa-solid fa-circle-check"></i> Selected ${plan} Plan successfully!`, 'success');
        });
    });

    // Check localStorage for saved plan selection on page load
    const savedPlan = localStorage.getItem('selectedPricingPlan');
    if (savedPlan) {
        selectPlan(savedPlan);
    }

    // Hero "Buy Now" triggers action on recommended plan, or redirects to pricing
    if (heroBuyNowBtn) {
        heroBuyNowBtn.addEventListener('click', () => {
            const currentPlan = localStorage.getItem('selectedPricingPlan') || 'Professional';
            showToast(`<i class="fa-solid fa-cart-plus"></i> Product Added Successfully! (${currentPlan} Plan)`, 'success');
            
            // If they haven't chosen a plan, scroll them to pricing to inspect other plans
            if (!localStorage.getItem('selectedPricingPlan')) {
                document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

/* ==========================================
   10. FAQ ACCORDION
   ========================================== */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length === 0) return;

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const body = item.querySelector('.faq-body');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-header').setAttribute('aria-expanded', 'false');
                otherItem.querySelector('.faq-body').style.maxHeight = null;
            });

            // Open clicked item if it was closed
            if (!isActive) {
                item.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });
}

/* ==========================================
   11. FORM VALIDATION (NEWSLETTER & CONTACT)
   ========================================== */
function initFormValidation() {
    const newsletterForm = document.getElementById('newsletter-form-action');
    const newsletterInput = document.getElementById('newsletter-email-input');
    const contactForm = document.getElementById('contact-form-action');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^\d{10}$/; // exactly 10 digits

    // Load saved email if exists for newsletter
    if (newsletterInput) {
        const savedEmail = localStorage.getItem('newsletterEmail');
        if (savedEmail) {
            newsletterInput.value = savedEmail;
        }
    }

    // A. Newsletter Subscribe
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailValue = newsletterInput.value.trim();

            if (!emailRegex.test(emailValue)) {
                showToast('<i class="fa-solid fa-triangle-exclamation"></i> Please enter a valid email address.', 'error');
                newsletterInput.style.borderColor = 'var(--error-color)';
                return;
            }

            // Validated!
            localStorage.setItem('newsletterEmail', emailValue);
            newsletterInput.style.borderColor = '';
            showToast('<i class="fa-solid fa-circle-check"></i> Subscription Successful!', 'success');
        });
    }

    // B. Contact Form Validation
    if (contactForm) {
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const phoneInput = document.getElementById('contact-phone');
        const messageInput = document.getElementById('contact-message');

        const validateField = (input, regex, groupSelector, errorSelector) => {
            const val = input.value.trim();
            const group = document.getElementById(groupSelector);
            let isValid = true;

            if (regex === null) {
                isValid = val.length > 0;
            } else {
                isValid = regex.test(val);
            }

            if (!isValid) {
                group.classList.add('has-error');
                group.classList.remove('has-success');
            } else {
                group.classList.remove('has-error');
                group.classList.add('has-success');
            }

            return isValid;
        };

        // Realtime change validators
        nameInput.addEventListener('input', () => validateField(nameInput, null, 'group-name', 'error-name'));
        emailInput.addEventListener('input', () => validateField(emailInput, emailRegex, 'group-email', 'error-email'));
        phoneInput.addEventListener('input', () => validateField(phoneInput, phoneRegex, 'group-phone', 'error-phone'));
        messageInput.addEventListener('input', () => validateField(messageInput, null, 'group-message', 'error-message'));

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const isNameValid = validateField(nameInput, null, 'group-name', 'error-name');
            const isEmailValid = validateField(emailInput, emailRegex, 'group-email', 'error-email');
            const isPhoneValid = validateField(phoneInput, phoneRegex, 'group-phone', 'error-phone');
            const isMessageValid = validateField(messageInput, null, 'group-message', 'error-message');

            if (isNameValid && isEmailValid && isPhoneValid && isMessageValid) {
                // Success action
                showToast('<i class="fa-solid fa-paper-plane"></i> Message Sent Successfully!', 'success');
                contactForm.reset();

                // Clear visual classes
                const groups = [
                    'group-name',
                    'group-email',
                    'group-phone',
                    'group-message'
                ];
                groups.forEach(id => {
                    document.getElementById(id).classList.remove('has-success');
                });
            } else {
                showToast('<i class="fa-solid fa-circle-exclamation"></i> Please fix validation errors in the form.', 'error');
            }
        });
    }
}

/* ==========================================
   12. BACK TO TOP BUTTON
   ========================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==========================================
   13. NOTIFICATION TOAST WIDGET
   ========================================== */
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    // Create toast card
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div>${message}</div>
    `;

    container.appendChild(toast);

    // Auto fadeout after 3.5 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        // Remove node after transition completes
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3500);
}
