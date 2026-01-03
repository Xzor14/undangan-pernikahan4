// Additional Effects and Animations

document.addEventListener('DOMContentLoaded', function() {
    // Typing effect for couple names
    function typeWriterEffect() {
        const bride = document.querySelector('.bride-display');
        const groom = document.querySelector('.groom-display');
        
        if (bride && groom) {
            const brideText = bride.textContent;
            const groomText = groom.textContent;
            
            bride.textContent = '';
            groom.textContent = '';
            
            let i = 0;
            let j = 0;
            
            function typeBride() {
                if (i < brideText.length) {
                    bride.textContent += brideText.charAt(i);
                    i++;
                    setTimeout(typeBride, 100);
                }
            }
            
            function typeGroom() {
                if (j < groomText.length) {
                    groom.textContent += groomText.charAt(j);
                    j++;
                    setTimeout(typeGroom, 100);
                }
            }
            
            setTimeout(typeBride, 500);
            setTimeout(typeGroom, 1500);
        }
    }

    // Confetti effect
    function createConfetti() {
        const colors = ['#ffd700', '#0a4d3c', '#1a7a5e', '#ffffff', '#ffed4e'];
        const confettiCount = 150;
        const container = document.getElementById('particles-js') || document.body;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.cssText = `
                position: fixed;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                transform: rotate(${Math.random() * 360}deg);
                z-index: 1000;
            `;
            
            const animation = confetti.animate([
                {
                    top: '-10px',
                    opacity: 1,
                    transform: `rotate(${Math.random() * 360}deg)`
                },
                {
                    top: '100vh',
                    opacity: 0,
                    transform: `rotate(${Math.random() * 720}deg)`
                }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
            });
            
            container.appendChild(confetti);
            
            animation.onfinish = () => {
                if (confetti.parentNode) {
                    confetti.remove();
                }
            };
        }
    }

    // Heartbeat effect for love elements
    function initHeartbeat() {
        const hearts = document.querySelectorAll('.fa-heart');
        
        hearts.forEach(heart => {
            heart.style.animation = 'heartbeat 1.5s infinite';
        });
    }

    // Progress bar for reading
    function initProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.className = 'progress-bar';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--accent-gold), var(--light-gold));
            width: 0%;
            z-index: 1001;
            transition: width 0.3s ease;
        `;
        
        document.body.prepend(progressBar);
        
        window.addEventListener('scroll', function() {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }

    // Image lazy loading
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    // Hover effects for cards
    function initHoverEffects() {
        const cards = document.querySelectorAll('.couple-card, .event-card, .wish-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.classList.add('hover-lift', 'glow');
            });
            
            card.addEventListener('mouseleave', function() {
                this.classList.remove('hover-lift', 'glow');
            });
        });
    }

    // Date formatting
    function formatDate(date) {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(date).toLocaleDateString('id-ID', options);
    }

    // Time formatting
    function formatTime(date) {
        const options = { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false
        };
        return new Date(date).toLocaleTimeString('id-ID', options);
    }

    // Initialize all effects when content is loaded
    window.addEventListener('contentLoaded', function() {
        typeWriterEffect();
        initHeartbeat();
        initProgressBar();
        initLazyLoading();
        initHoverEffects();
        
        // Add confetti on special interactions
        document.querySelector('.btn-open-invitation')?.addEventListener('click', function() {
            setTimeout(createConfetti, 500);
        });
        
        // Add confetti when scrolling to hero section
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.target.id === 'hero') {
                    setTimeout(createConfetti, 1000);
                }
            });
        }, { threshold: 0.5 });
        
        const heroSection = document.getElementById('hero');
        if (heroSection) observer.observe(heroSection);
        
        // Add confetti to RSVP submission
        document.querySelectorAll('.btn-rsvp').forEach(btn => {
            btn.addEventListener('click', function() {
                setTimeout(createConfetti, 300);
            });
        });
    });

    // Export functions
    window.createConfetti = createConfetti;
    window.initAnimations = function() {
        typeWriterEffect();
        initHeartbeat();
        initHoverEffects();
    };
});