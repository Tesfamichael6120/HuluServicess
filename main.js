// HuluService - Main JavaScript File
// Made by Tesfamichael

document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeParticles();
    initializeCarousel();
    initializeScrollEffects();
});

// Initialize animations
function initializeAnimations() {
    // Typewriter effect for hero title
    const typed = new Typed('#typed-text', {
        strings: [
            'Connecting You with Quality Services',
            'Your Trusted Service Marketplace',
            'Professional Services Made Simple'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });

    // Animate service cards on scroll
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        anime({
            targets: card,
            translateY: [50, 0],
            opacity: [0, 1],
            delay: index * 100,
            duration: 800,
            easing: 'easeOutCubic'
        });
    });

    // Animate provider cards
    const providerCards = document.querySelectorAll('.provider-card');
    providerCards.forEach((card, index) => {
        anime({
            targets: card,
            scale: [0.8, 1],
            opacity: [0, 1],
            delay: index * 150,
            duration: 600,
            easing: 'easeOutBack'
        });
    });
}

// Particle system for hero background
function initializeParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    let particles = [];
    let mouseX = 0;
    let mouseY = 0;

    function setup() {
        const p5Canvas = createCanvas(windowWidth, windowHeight);
        p5Canvas.parent('particles-canvas');
        
        // Create particles
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: random(width),
                y: random(height),
                size: random(2, 6),
                speedX: random(-0.5, 0.5),
                speedY: random(-0.5, 0.5),
                opacity: random(0.1, 0.3)
            });
        }
    }

    function draw() {
        clear();
        
        // Update and draw particles
        particles.forEach(particle => {
            // Move particles
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Wrap around edges
            if (particle.x > width) particle.x = 0;
            if (particle.x < 0) particle.x = width;
            if (particle.y > height) particle.y = 0;
            if (particle.y < 0) particle.y = height;
            
            // Mouse interaction
            const distance = dist(mouseX, mouseY, particle.x, particle.y);
            if (distance < 100) {
                const force = map(distance, 0, 100, 0.02, 0);
                const angle = atan2(particle.y - mouseY, particle.x - mouseX);
                particle.speedX += cos(angle) * force;
                particle.speedY += sin(angle) * force;
            }
            
            // Draw particle
            fill(255, 255, 255, particle.opacity * 255);
            noStroke();
            ellipse(particle.x, particle.y, particle.size);
        });
        
        // Draw connections
        particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(otherParticle => {
                const distance = dist(particle.x, particle.y, otherParticle.x, otherParticle.y);
                if (distance < 150) {
                    const opacity = map(distance, 0, 150, 0.1, 0);
                    stroke(255, 255, 255, opacity * 255);
                    strokeWeight(1);
                    line(particle.x, particle.y, otherParticle.x, otherParticle.y);
                }
            });
        });
    }

    function windowResized() {
        resizeCanvas(windowWidth, windowHeight);
    }

    function mouseMoved() {
        mouseX = mouseX;
        mouseY = mouseY;
    }

    // Make functions global for p5.js
    window.setup = setup;
    window.draw = draw;
    window.windowResized = windowResized;
    window.mouseMoved = mouseMoved;
}

// Initialize carousel
function initializeCarousel() {
    const splide = new Splide('#providers-carousel', {
        type: 'loop',
        perPage: 3,
        perMove: 1,
        gap: '1rem',
        autoplay: true,
        interval: 4000,
        pauseOnHover: true,
        breakpoints: {
            1024: {
                perPage: 2,
            },
            640: {
                perPage: 1,
            }
        }
    });
    
    splide.mount();
}

// Scroll effects
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Service filtering function
function filterServices(category) {
    // Animate click feedback
    const card = event.currentTarget;
    anime({
        targets: card,
        scale: [1, 0.95, 1],
        duration: 200,
        easing: 'easeInOutQuad'
    });

    // Show notification
    showNotification(`Filtering ${category.replace('-', ' ')} services...`, 'info');
    
    // Redirect to services page with filter
    setTimeout(() => {
        window.location.href = `services.html?category=${category}`;
    }, 500);
}

// Provider booking function
function bookProvider(providerId) {
    // Animate button feedback
    const button = event.currentTarget;
    anime({
        targets: button,
        scale: [1, 0.95, 1],
        duration: 200,
        easing: 'easeInOutQuad'
    });

    // Show booking notification
    showNotification('Redirecting to booking page...', 'success');
    
    // Redirect to providers page with provider selected
    setTimeout(() => {
        window.location.href = `providers.html?provider=${providerId}`;
    }, 500);
}

// Scroll to services section
function scrollToServices() {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
        servicesSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300`;
    
    // Set notification style based on type
    switch (type) {
        case 'success':
            notification.classList.add('bg-green-500', 'text-white');
            break;
        case 'error':
            notification.classList.add('bg-red-500', 'text-white');
            break;
        case 'warning':
            notification.classList.add('bg-yellow-500', 'text-white');
            break;
        default:
            notification.classList.add('bg-blue-500', 'text-white');
    }
    
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <span>${getNotificationIcon(type)}</span>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success':
            return '✅';
        case 'error':
            return '❌';
        case 'warning':
            return '⚠️';
        default:
            return 'ℹ️';
    }
}

// Contact form handling
function handleContactForm(formData) {
    // Simulate form submission
    showNotification('Sending your message...', 'info');
    
    setTimeout(() => {
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
    }, 2000);
}

// Service search functionality
function searchServices(query) {
    if (!query) return;
    
    showNotification(`Searching for "${query}"...`, 'info');
    
    // Simulate search delay
    setTimeout(() => {
        window.location.href = `services.html?search=${encodeURIComponent(query)}`;
    }, 1000);
}

// Navigation active state
function updateActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Initialize navigation on page load
document.addEventListener('DOMContentLoaded', updateActiveNavigation);

// Utility functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function formatRating(rating) {
    return '⭐'.repeat(Math.floor(rating)) + (rating % 1 ? '☆' : '');
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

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

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    showNotification('Something went wrong. Please try again.', 'error');
});

// Service worker registration for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Export functions for use in other pages
window.HuluService = {
    filterServices,
    bookProvider,
    showNotification,
    handleContactForm,
    searchServices,
    formatPrice,
    formatRating,
    calculateDistance,
    debounce
};