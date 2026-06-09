/* ==========================================================================
   MJ LIFESTYLE & FITNESS STUDIO - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- MOBILE MENU TOGGLE ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            // Toggle burger icon vs close icon
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('open')) {
                icon.classList.remove('fa-bars-staggered');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars-staggered');
            }
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars-staggered');
            });
        });
    }


    // --- STICKY HEADER SCROLL EFFECT ---
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    // --- ACTIVE LINK SCROLL SPY ---
    const sections = document.querySelectorAll('section[id]');
    
    function scrollActive() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Offset for sticky header
            const sectionId = current.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    correspondingLink.classList.add('active');
                } else {
                    correspondingLink.classList.remove('active');
                }
            }
        });
    }
    window.addEventListener('scroll', scrollActive);


    // --- TESTIMONIAL CAROUSEL SLIDER ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    let currentSlide = 0;
    let autoPlayInterval;

    function showSlide(index) {
        // Wrap around bounds
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        // Reset classes
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Set active slide and dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 6000); // Shift every 6 seconds
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    if (slides.length > 0) {
        // Next & Prev button listeners
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentSlide + 1);
                resetAutoPlay();
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentSlide - 1);
                resetAutoPlay();
            });
        }

        // Dot click listeners
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                resetAutoPlay();
            });
        });

        // Initialize Carousel
        showSlide(currentSlide);
        startAutoPlay();
    }


    // --- INQUIRY FORM VALIDATION & SIMULATION ---
    const form = document.getElementById('inquiry-form');
    const successMsg = document.getElementById('success-message');
    const closeSuccessBtn = document.getElementById('close-success-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (form && successMsg) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Inputs
            const nameInput = document.getElementById('name');
            const phoneInput = document.getElementById('phone');
            const programInput = document.getElementById('program');

            // Validation states
            let isValid = true;

            // Name validation (Length > 2)
            if (nameInput.value.trim().length < 2) {
                nameInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                nameInput.parentElement.classList.remove('invalid');
            }

            // Phone validation (10 digit regex)
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(phoneInput.value.trim())) {
                phoneInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                phoneInput.parentElement.classList.remove('invalid');
            }

            // Program validation (Dropdown selected value)
            if (programInput.value === "") {
                programInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                programInput.parentElement.classList.remove('invalid');
            }

            // Submit if valid
            if (isValid) {
                // Change submit button to loading state
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending Details <i class="fa-solid fa-spinner fa-spin btn-icon"></i>';

                // Simulate API call / Email submission
                setTimeout(() => {
                    // Show success block overlay inside the form card
                    successMsg.classList.add('show');
                    
                    // Reset Form
                    form.reset();
                    
                    // Restore button state
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                }, 1500);
            }
        });

        // Clear invalid classes on input correction
        const formFields = form.querySelectorAll('input, select');
        formFields.forEach(field => {
            field.addEventListener('input', () => {
                if (field.parentElement.classList.contains('invalid')) {
                    field.parentElement.classList.remove('invalid');
                }
            });
            if (field.tagName === 'SELECT') {
                field.addEventListener('change', () => {
                    if (field.parentElement.classList.contains('invalid')) {
                        field.parentElement.classList.remove('invalid');
                    }
                });
            }
        });

        // Close success screen
        if (closeSuccessBtn) {
            closeSuccessBtn.addEventListener('click', () => {
                successMsg.classList.remove('show');
            });
        }
    }


    // --- SCROLL REVEAL ANIMATIONS (Intersection Observer) ---
    // Dynamically apply animation-ready classes to sections
    const animatedSections = [
        { selector: '.programs-grid .program-card', threshold: 0.1 },
        { selector: '.about-content', threshold: 0.2 },
        { selector: '.about-image-wrapper', threshold: 0.2 },
        { selector: '.why-grid .why-card', threshold: 0.1 },
        { selector: '.testimonial-carousel-container', threshold: 0.2 },
        { selector: '.contact-info-panel', threshold: 0.2 },
        { selector: '.contact-form-panel', threshold: 0.2 },
        { selector: '.stats-container .stat-card', threshold: 0.1 }
    ];

    // Setup Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px', // Trigger slightly before viewport entry
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate once only
            }
        });
    }, observerOptions);

    // Attach elements to observer
    animatedSections.forEach(cfg => {
        const elements = document.querySelectorAll(cfg.selector);
        elements.forEach((el, index) => {
            el.classList.add('reveal');
            // Add a staggered transition delay for grid cards
            if (cfg.selector.includes('card') || cfg.selector.includes('program')) {
                el.style.transitionDelay = `${(index % 3) * 0.15}s`;
            }
            revealObserver.observe(el);
        });
    });

});
