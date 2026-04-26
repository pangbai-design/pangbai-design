/* ========================================
   PD Studio - Interactive Script
======================================== */

// DOM Elements
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');
const workItems = document.querySelectorAll('.work-item');

// ========================================
// Navigation Scroll Effect
// ========================================
function handleScroll() {
    const scrollY = window.scrollY;
    
    // Add background to navbar on scroll
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active nav link based on scroll position
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);

// ========================================
// Smooth Scroll for Nav Links
// ========================================
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        const offsetTop = targetSection.offsetTop - 80;
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    });
});

// ========================================
// Intersection Observer for Animations
// ========================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Observe work items
workItems.forEach((item, index) => {
    item.classList.add('fade-in');
    item.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(item);
});

// ========================================
// Mobile Menu Toggle
// ========================================
const navMenu = document.querySelector('.nav-menu');
const navMenuLinks = document.querySelector('.nav-links');

navMenu.addEventListener('click', function() {
    this.classList.toggle('active');
    navMenuLinks.classList.toggle('active');
});

// ========================================
// Language Switch (Placeholder)
// ========================================
const langCn = document.querySelector('.lang-cn');
const langEn = document.querySelector('.lang-en');

langCn.addEventListener('click', function() {
    langCn.classList.add('active');
    langEn.classList.remove('active');
    // In a real scenario, switch all content to Chinese
    document.documentElement.lang = 'zh-CN';
});

langEn.addEventListener('click', function() {
    langEn.classList.add('active');
    langCn.classList.remove('active');
    // In a real scenario, switch all content to English
    document.documentElement.lang = 'en';
});

// ========================================
// Work Item Hover Effects
// ========================================
workItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// ========================================
// News Item Hover
// ========================================
const newsItems = document.querySelectorAll('.news-item');
newsItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        // Placeholder: navigate to article page
        console.log('Navigate to article:', this.querySelector('.news-title').textContent);
    });
});

// ========================================
// Lazy Loading Images
// ========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// Parallax Effect for Hero
// ========================================
const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrollY / window.innerHeight);
    }
});

// ========================================
// Form Validation (if contact form exists)
// ========================================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Add form validation logic here
        console.log('Form submitted');
    });
}

// ========================================
// Back to Top Button (Optional Enhancement)
// ========================================
let backToTopButton = document.querySelector('.back-to-top');

if (!backToTopButton) {
    backToTopButton = document.createElement('button');
    backToTopButton.className = 'back-to-top';
    backToTopButton.innerHTML = '↑';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border: 1px solid #000;
        background: #fff;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
    `;
    document.body.appendChild(backToTopButton);
    
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.visibility = 'visible';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.visibility = 'hidden';
    }
});

// ========================================
// Console Welcome Message
// ========================================
console.log('%c 旁白设计工作室 ', 'background: #000; color: #fff; font-size: 24px; padding: 10px;');
console.log('%c Architecture / Landscape / Interior ', 'font-size: 14px; color: #666;');
console.log('%c 建筑是空间的叙事者。 ', 'font-size: 12px;');
