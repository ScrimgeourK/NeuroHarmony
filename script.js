// Simple smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Handle smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Testimonials Carousel Functionality
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentSlide = 0;
    let autoRotateInterval;
    
    // Ensure we have testimonials before setting up carousel
    if (testimonialCards.length === 0) return;
    
    function showSlide(index) {
        // Ensure index is within bounds
        if (index < 0) index = testimonialCards.length - 1;
        if (index >= testimonialCards.length) index = 0;
        
        // Hide all cards and deactivate all dots
        testimonialCards.forEach(card => {
            card.classList.remove('active');
        });
        testimonialDots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current card and activate current dot
        testimonialCards[index].classList.add('active');
        if (testimonialDots[index]) {
            testimonialDots[index].classList.add('active');
        }
        
        currentSlide = index;
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    function startAutoRotate() {
        if (testimonialCards.length > 1) {
            autoRotateInterval = setInterval(nextSlide, 5000);
        }
    }
    
    function stopAutoRotate() {
        if (autoRotateInterval) {
            clearInterval(autoRotateInterval);
            autoRotateInterval = null;
        }
    }
    
    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            nextSlide();
            stopAutoRotate();
            startAutoRotate();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            prevSlide();
            stopAutoRotate();
            startAutoRotate();
        });
    }
    
    // Dot navigation
    testimonialDots.forEach((dot, index) => {
        dot.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showSlide(index);
            stopAutoRotate();
            startAutoRotate();
        });
    });
    
    // Pause auto-rotate on hover
    const testimonialContainer = document.querySelector('.testimonials-container');
    if (testimonialContainer) {
        testimonialContainer.addEventListener('mouseenter', stopAutoRotate);
        testimonialContainer.addEventListener('mouseleave', startAutoRotate);
    }
    
    // Initialize carousel
    showSlide(0);
    startAutoRotate();
});