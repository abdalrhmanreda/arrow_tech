// ================================
// 🎬 INITIALIZATION
// ================================
import { db } from "../firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Loading screen removal logic
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
        console.log("Hiding loading screen...");
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 500);
    }
}

// Handle load event or check if already loaded
if (document.readyState === 'complete') {
    hideLoadingScreen();
} else {
    window.addEventListener('load', hideLoadingScreen);
}

// Emergency fallback to ensure loading screen is removed
setTimeout(hideLoadingScreen, 3000);

// ================================
// 🌓 THEME TOGGLE
// ================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

const savedTheme = localStorage.getItem('arrow-tech-theme') || 'light';
html.setAttribute('data-theme', savedTheme);
if (themeIcon) updateThemeIcon(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('arrow-tech-theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    if (themeIcon) themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
}

// ================================
// 📱 MOBILE MENU
// ================================
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });
}

// ================================
// 🎯 NAVBAR SCROLL
// ================================
const navbar = document.getElementById('navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ================================
// 🔗 ACTIVE NAV LINK
// ================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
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

// ================================
// 📊 COUNTER ANIMATION
// ================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + (element.textContent.includes('%') ? '%' : '+');
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + (element.textContent.includes('%') ? '%' : '+');
        }
    };
    updateCounter();
}

// ================================
// 🎨 REVEAL ON SCROLL
// ================================
// Initialize after content is rendered
// Initialize after content is rendered
function initializeContent() {
    console.log("Initializing content animations and forms...");
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');

                    // Animate counters when stats section is visible
                    if (entry.target.classList.contains('stat-item')) {
                        const counter = entry.target.querySelector('.stat-number');
                        if (counter && !counter.dataset.animated) {
                            animateCounter(counter);
                            counter.dataset.animated = "true";
                        }
                    }
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Initialize Forms after content is rendered
    setupForms();
}

// Listen for the event or check if already rendered
if (document.querySelector('.hero-container')) {
    initializeContent();
} else {
    window.addEventListener('tech-content-rendered', initializeContent);
}

// Fallback in case the event is missed
setTimeout(() => {
    if (document.querySelectorAll('.reveal').length > 0 && !document.querySelector('.reveal.active')) {
        initializeContent();
    }
}, 2000);


// ================================
// 📧 FORM SUBMISSION
// ================================
function setupForms() {
    console.log("Setting up form listeners...");

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            console.log("Contact form submitted");

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            try {
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone')?.value || "";
                const service = document.getElementById('service').value;
                const message = document.getElementById('message').value;

                console.log("Adding contact doc to Firestore...");

                // Add a timeout to prevent hanging indefinitely
                const addDocPromise = addDoc(collection(db, "messages"), {
                    name,
                    email,
                    phone,
                    service,
                    message,
                    timestamp: serverTimestamp(),
                    status: 'new'
                });

                await Promise.race([
                    addDocPromise,
                    new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 10000))
                ]);

                console.log("Contact doc added successfully");
                alert('Thank you for your message! We will get back to you within 24 hours.');
                contactForm.reset();
            } catch (error) {
                console.error("Error adding contact document: ", error);
                alert('Error sending message: ' + error.message);
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    } else {
        console.warn("Contact form not found");
    }

    // Schedule Form
    const scheduleForm = document.querySelector('.schedule-form');
    if (scheduleForm) {
        // Time Slot Selection
        let selectedTime = null;
        let selectedDate = new Date().getDate(); // Default to today

        // Add click listeners to time slots (using event delegation or re-querying after render)
        // Since they are rendered by renderer, we might need to wait or just query them now if they exist
        const timeSlotsContainer = document.querySelector('.time-slots');
        if (timeSlotsContainer) {
            timeSlotsContainer.addEventListener('click', (e) => {
                const slot = e.target.closest('.time-slot');
                if (slot) {
                    // Remove active class from all
                    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
                    // Add to current
                    slot.classList.add('selected');
                    selectedTime = slot.textContent.trim();
                }
            });
        }

        // Calendar Date Selection
        const calendarGrid = document.querySelector('.calendar-grid');
        if (calendarGrid) {
            calendarGrid.addEventListener('click', (e) => {
                const day = e.target.closest('.calendar-day');
                if (day && !day.classList.contains('empty')) {
                    document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
                    day.classList.add('selected');
                    selectedDate = day.textContent.trim();
                }
            });
        }

        scheduleForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            console.log("Schedule form submitted");

            const nameInput = document.getElementById('schedule-name');
            const emailInput = document.getElementById('schedule-email');

            // Validation
            if (!nameInput || !nameInput.value.trim()) {
                alert('Please enter your name.');
                return;
            }
            if (!emailInput || !emailInput.value.trim()) {
                alert('Please enter your email.');
                return;
            }
            if (!selectedTime) {
                alert('Please select a time for your consultation.');
                return;
            }

            const submitBtn = scheduleForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Booking...';
            submitBtn.disabled = true;

            try {
                const name = nameInput.value;
                const email = emailInput.value;

                const videoOption = scheduleForm.querySelector('input[name="video"]:checked');
                const videoPlatform = videoOption ? videoOption.value : "Unknown";

                // Get current month/year for context
                const now = new Date();
                const fullDate = `${now.getFullYear()}-${now.getMonth() + 1}-${selectedDate}`;

                console.log("Adding schedule doc:", { name, email, videoPlatform, fullDate, selectedTime });

                const addDocPromise = addDoc(collection(db, "schedules"), {
                    name,
                    email,
                    videoPlatform,
                    date: fullDate,
                    time: selectedTime,
                    timestamp: serverTimestamp(),
                    status: 'pending'
                });

                await Promise.race([
                    addDocPromise,
                    new Promise((_, reject) => setTimeout(() => reject(new Error('Network timeout - check your connection')), 15000))
                ]);

                console.log("Schedule doc added successfully");
                alert('Consultation scheduled successfully! Check your email for confirmation.');
                scheduleForm.reset();

                // Reset selection visuals
                document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
                selectedTime = null;
            } catch (error) {
                console.error("Error booking schedule: ", error);
                alert('Error booking consultation: ' + error.message);
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    } else {
        console.warn("Schedule form not found");
    }
}

// ================================
// 🎨 SMOOTH SCROLL
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// 🎯 PARALLAX EFFECT
// ================================
const heroShapes = document.querySelectorAll('.hero-shape');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    heroShapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.1;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ================================
// 🔍 CONSOLE BRANDING
// ================================
console.log(
    '%c🚀 Arrow Tech',
    'font-size: 40px; font-weight: bold; background: linear-gradient(135deg, #0071E3, #06B6D4); -webkit-background-clip: text; -webkit-text-fill-color: transparent;'
);
