// DOM Elements
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");
const scrollBtn = document.getElementById("scrollBtn");
const downloadCV = document.getElementById("downloadCV");
const contactForm = document.getElementById("contactForm");
const statNumbers = document.querySelectorAll(".stat-number");
const skillBars = document.querySelectorAll(".skill-progress");
const projectCards = document.querySelectorAll(".project-card");
const timelineItems = document.querySelectorAll(".timeline-item");

// State Management
let currentTheme = localStorage.getItem("theme") || "light";
let isScrolling = false;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    initializeTheme();
    initializeAnimations();
    initializeEventListeners();
    observeSections();
    animateStats();
    animateSkillBars();
});

// Theme Management
function initializeTheme() {
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon();
}

function toggleTheme() {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("theme", currentTheme);
    updateThemeIcon();
    
    // Add transition effect
    document.body.style.transition = "all 0.3s ease";
    setTimeout(() => {
        document.body.style.transition = "";
    }, 300);
}

function updateThemeIcon() {
    themeIcon.textContent = currentTheme === "light" ? "" : "";
}

// Event Listeners
function initializeEventListeners() {
    // Menu toggle
    menuBtn.addEventListener("click", toggleMenu);
    
    // Theme toggle
    themeToggle.addEventListener("click", toggleTheme);
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener("click", handleNavLinkClick);
    });
    
    // Scroll button
    scrollBtn.addEventListener("click", () => {
        smoothScrollTo("#about");
    });
    
    // Download CV button
    downloadCV.addEventListener("click", () => {
        showNotification("CV download started!");
    });
    
    // Contact form
    contactForm.addEventListener("submit", handleFormSubmit);
    
    // Project cards
    projectCards.forEach(card => {
        card.addEventListener("click", () => handleProjectClick(card));
    });
    
    // Keyboard support
    document.addEventListener("keydown", handleKeyPress);
    
    // Scroll events
    window.addEventListener("scroll", handleScroll);
    
    // Window resize
    window.addEventListener("resize", handleResize);
}

// Menu Management
function toggleMenu() {
    const isOpen = sidebar.classList.toggle("open");
    menuBtn.classList.toggle("active");
    
    // Prevent body scroll when menu is open
    if (isOpen) {
        document.body.style.overflow = "hidden";
    } else {
        document.body.style.overflow = "";
    }
}

function closeMenu() {
    sidebar.classList.remove("open");
    menuBtn.classList.remove("active");
    document.body.style.overflow = "";
}

// Navigation
function handleNavLinkClick(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute("href");
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        smoothScrollTo(targetId);
        setActiveNavLink(e.target);
        closeMenu();
    }
}

function setActiveNavLink(activeLink) {
    navLinks.forEach(link => link.classList.remove("active"));
    activeLink.classList.add("active");
}

// Smooth Scrolling
function smoothScrollTo(targetId) {
    const target = document.querySelector(targetId);
    if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
}

// Form Handling
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    showNotification("Message sent successfully! I'll get back to you soon.");
    contactForm.reset();
    
    // In a real application, you would send this data to a server
    console.log("Form data:", data);
}

// Project Interactions
function handleProjectClick(card) {
    const projectId = card.dataset.project;
    
    // Add click animation
    card.style.transform = "scale(0.95)";
    setTimeout(() => {
        card.style.transform = "";
    }, 200);
    
    showNotification(`Opening project ${projectId} details...`);
    
    // In a real application, you might open a modal or navigate to project page
}

// Keyboard Support
function handleKeyPress(e) {
    switch(e.key) {
        case "Escape":
            closeMenu();
            break;
        case "ArrowDown":
            navigateToNextSection();
            break;
        case "ArrowUp":
            navigateToPreviousSection();
            break;
        case "t":
        case "T":
            toggleTheme();
            break;
    }
}

function navigateToNextSection() {
    const activeSection = document.querySelector(".section.active");
    const nextSection = activeSection.nextElementSibling;
    
    if (nextSection && nextSection.classList.contains("section")) {
        smoothScrollTo(`#${nextSection.id}`);
    }
}

function navigateToPreviousSection() {
    const activeSection = document.querySelector(".section.active");
    const prevSection = activeSection.previousElementSibling;
    
    if (prevSection && prevSection.classList.contains("section")) {
        smoothScrollTo(`#${prevSection.id}`);
    }
}

// Scroll Handling
function handleScroll() {
    if (!isScrolling) {
        window.requestAnimationFrame(() => {
            updateActiveSection();
            updateHeaderVisibility();
            isScrolling = false;
        });
        isScrolling = true;
    }
}

function updateActiveSection() {
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Update active section
            sections.forEach(s => s.classList.remove("active"));
            section.classList.add("active");
            
            // Update active nav link
            const activeNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeNavLink) {
                setActiveNavLink(activeNavLink);
            }
        }
    });
}

function updateHeaderVisibility() {
    const header = document.querySelector(".header");
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > 100) {
        header.style.background = currentTheme === "light" 
            ? "rgba(255, 255, 255, 0.98)" 
            : "rgba(26, 32, 44, 0.98)";
    } else {
        header.style.background = currentTheme === "light" 
            ? "rgba(255, 255, 255, 0.95)" 
            : "rgba(26, 32, 44, 0.95)";
    }
}

// Resize Handling
function handleResize() {
    // Close menu on resize if needed
    if (window.innerWidth > 768) {
        closeMenu();
    }
}

// Animations
function initializeAnimations() {
    // Add entrance animations to elements
    const animatedElements = document.querySelectorAll(".highlight-item, .stat-item, .skill-category, .project-card, .timeline-item");
    
    animatedElements.forEach((element, index) => {
        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
        element.style.transition = `all 0.6s ease ${index * 0.1}s`;
    });
}

function observeSections() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateElement(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll(".highlight-item, .stat-item, .skill-category, .project-card, .timeline-item");
    animatedElements.forEach(element => observer.observe(element));
}

function animateElement(element) {
    element.style.opacity = "1";
    element.style.transform = "translateY(0)";
    
    // Special handling for timeline items
    if (element.classList.contains("timeline-item")) {
        element.classList.add("visible");
    }
}

// Stats Animation
function animateStats() {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const target = parseInt(statNumber.dataset.target);
                animateNumber(statNumber, target);
                statsObserver.unobserve(statNumber);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => statsObserver.observe(stat));
}

function animateNumber(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 30);
}

// Skill Bars Animation
function animateSkillBars() {
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const progress = skillBar.dataset.progress;
                setTimeout(() => {
                    skillBar.style.width = `${progress}%`;
                }, 200);
                skillsObserver.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => skillsObserver.observe(bar));
}

// Notifications
function showNotification(message) {
    // Create notification element
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = "translateX(0)";
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = "translateX(100%)";
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Parallax Effect for Hero Section
function initParallax() {
    const heroSection = document.querySelector(".hero");
    const floatingElements = document.querySelectorAll(".floating-element");
    
    window.addEventListener("scroll", () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
        
        floatingElements.forEach((element, index) => {
            const speed = 0.2 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.05}deg)`;
        });
    });
}

// Initialize parallax
initParallax();

// Mouse tracking for interactive elements
function initMouseTracking() {
    const projectCards = document.querySelectorAll(".project-card");
    
    projectCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}

// Initialize mouse tracking
initMouseTracking();

// Performance optimization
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

// Debounce scroll and resize handlers
window.addEventListener("scroll", debounce(handleScroll, 10));
window.addEventListener("resize", debounce(handleResize, 100));

// Add loading animation
window.addEventListener("load", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.5s ease";
    
    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);
});

// Console welcome message
console.log("%c Welcome to my Portfolio!", "font-size: 20px; font-weight: bold; color: #667eea;");
console.log("%cBuilt with passion and modern web technologies", "font-size: 14px; color: #764ba2;");