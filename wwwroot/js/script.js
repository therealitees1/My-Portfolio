document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Mobile Menu Navigation
    const navToggle = document.getElementById('nav-toggle-btn');
    const navMenu = document.getElementById('nav-menu-bar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            
            // Toggle icon inside menu button
            const icon = navToggle.querySelector('i');
            if (icon) {
                const isOpen = navMenu.classList.contains('open');
                icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
                lucide.createIcons();
            }
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            }
        });
    });

    // 3. Theme Toggle (Light / Dark Mode)
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const theme = document.documentElement.getAttribute('data-theme');
            const newTheme = theme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // 4. Sticky Header on Scroll
    const header = document.getElementById('main-header');
    const backToTopBtn = document.getElementById('back-to-top-btn');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Header styles
        if (header) {
            if (scrollPos > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Back to top button visibility
        if (backToTopBtn) {
            if (scrollPos > 500) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        }
    });

    // Scroll to top
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 5. Active Link Highlighting based on Sections Scroll Position
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 6. Interactive Projects Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active from other buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Reset card displays with animations
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9) translateY(10px)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 200);
            });
        });
    });

    // 7. Contact Form Validation and Mock Submission
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const statusMsg = document.getElementById('form-status-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clean up error classes
            nameInput.parentElement.parentElement.classList.remove('has-error');
            emailInput.parentElement.parentElement.classList.remove('has-error');
            messageInput.parentElement.parentElement.classList.remove('has-error');
            
            let isValid = true;

            // Validate Name
            if (!nameInput.value.trim()) {
                nameInput.parentElement.parentElement.classList.add('has-error');
                isValid = false;
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                emailInput.parentElement.parentElement.classList.add('has-error');
                isValid = false;
            }

            // Validate Message
            if (!messageInput.value.trim()) {
                messageInput.parentElement.parentElement.classList.add('has-error');
                isValid = false;
            }

            if (isValid) {
                // Mock success submission
                const submitBtn = document.getElementById('contact-submit-btn');
                const btnText = submitBtn.querySelector('span');
                const btnIcon = submitBtn.querySelector('i');

                // Visual submit loading status
                btnText.textContent = 'Sending...';
                if (btnIcon) btnIcon.setAttribute('data-lucide', 'loader');
                lucide.createIcons();
                submitBtn.disabled = true;

                setTimeout(() => {
                    // Success display
                    statusMsg.textContent = 'Thank you! Your message has been sent successfully.';
                    statusMsg.className = 'form-status success';
                    
                    // Reset inputs
                    contactForm.reset();
                    
                    // Restore button
                    btnText.textContent = 'Send Message';
                    if (btnIcon) btnIcon.setAttribute('data-lucide', 'send');
                    lucide.createIcons();
                    submitBtn.disabled = false;
                    
                    // Clear message after 5 seconds
                    setTimeout(() => {
                        statusMsg.style.display = 'none';
                    }, 5000);
                }, 1500);
            } else {
                statusMsg.textContent = 'Please fill out all the fields correctly.';
                statusMsg.className = 'form-status error';
            }
        });
    }

    // 8. Entrance Scroll Animations (IntersectionObserver)
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation selectors
    const animateElements = document.querySelectorAll(
        '.strength-card, .skills-category-card, .project-card, .timeline-card'
    );
    
    // Add CSS initial state class to elements
    animateElements.forEach(el => {
        el.classList.add('fade-in-hidden');
        animateOnScroll.observe(el);
    });
});

// Append CSS rules for Intersection Observer to dynamically fade in cards
const animStyle = document.createElement('style');
animStyle.textContent = `
    .fade-in-hidden {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .fade-in-visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animStyle);
