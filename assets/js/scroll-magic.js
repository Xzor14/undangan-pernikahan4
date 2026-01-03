// SCROLL MAGIC & ANIMATIONS
class ScrollMagicEffects {
    constructor() {
        this.init();
    }
    
    init() {
        this.initParallax();
        this.initScrollAnimations();
        this.initProgressBar();
        this.initStickyNav();
    }
    
    // Parallax Background Effect
    initParallax() {
        const bgImage = document.querySelector('.bg-image');
        if (!bgImage) return;
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            bgImage.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Scroll-triggered Animations
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Add specific animations based on class
                    if (entry.target.classList.contains('couple-card')) {
                        entry.target.style.animation = 'slideInUp 0.8s ease forwards';
                    }
                    
                    if (entry.target.classList.contains('gallery-item')) {
                        entry.target.style.animation = 'fadeInScale 0.6s ease forwards';
                    }
                }
            });
        }, observerOptions);
        
        // Observe all elements with data-animate attribute
        document.querySelectorAll('[data-animate]').forEach(el => {
            observer.observe(el);
        });
        
        // Observe sections
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
    }
    
    // Progress Bar for Navigation
    initProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.innerHTML = `
            <div class="progress-bar">
                <div class="progress-fill"></div>
            </div>
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            
            const progressFill = document.querySelector('.progress-fill');
            if (progressFill) {
                progressFill.style.width = scrolled + '%';
            }
        });
    }
    
    // Sticky Navigation with highlight
    initStickyNav() {
        const nav = document.getElementById('mainNav');
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        if (!nav) return;
        
        window.addEventListener('scroll', () => {
            // Sticky nav
            if (window.pageYOffset > 100) {
                nav.classList.add('sticky');
            } else {
                nav.classList.remove('sticky');
            }
            
            // Section highlighting
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (pageYOffset >= (sectionTop - 100)) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ScrollMagicEffects();
});