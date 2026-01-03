// Main JavaScript File - Core functionality

document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 2000);

    // Initialize variables
    let musicPlaying = false;
    const bgMusic = document.getElementById('bgMusic');
    const musicControl = document.getElementById('musicControl');
    const musicIcon = document.getElementById('musicIcon');
    
    // Set music volume
    if (bgMusic) {
        bgMusic.volume = 0.5;
    }

    // Audio error handling
    if (bgMusic) {
        bgMusic.addEventListener('error', (e) => {
            console.error('Error loading audio:', e);
            if (musicIcon) {
                musicIcon.className = 'fas fa-exclamation-triangle';
            }
            if (musicControl) {
                musicControl.title = 'File musik tidak ditemukan';
            }
        });

        bgMusic.addEventListener('canplay', () => {
            console.log('✅ Audio siap diputar');
        });
    }

    // Music control function
    function playMusic() {
        if (!bgMusic) return;
        
        bgMusic.play().then(() => {
            musicPlaying = true;
            if (musicControl) {
                musicControl.classList.add('playing');
            }
            if (musicIcon) {
                musicIcon.className = 'fas fa-volume-up';
            }
        }).catch(error => {
            console.log('Autoplay blocked:', error);
            if (musicIcon) {
                musicIcon.className = 'fas fa-volume-mute';
            }
        });
    }

    // Toggle music
    window.toggleMusic = function() {
        if (!bgMusic) return;
        
        if (musicPlaying) {
            bgMusic.pause();
            musicPlaying = false;
            if (musicControl) {
                musicControl.classList.remove('playing');
            }
            if (musicIcon) {
                musicIcon.className = 'fas fa-volume-mute';
            }
        } else {
            bgMusic.play().then(() => {
                musicPlaying = true;
                if (musicControl) {
                    musicControl.classList.add('playing');
                }
                if (musicIcon) {
                    musicIcon.className = 'fas fa-volume-up';
                }
            }).catch(error => {
                console.error('Error playing music:', error);
                alert('Tidak dapat memutar musik. Silakan coba lagi.');
            });
        }
    };

    // Get query parameter from URL
    window.getQueryParam = function(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    };

    // Load guest name from URL
    window.loadGuestName = function() {
        const guestNameElement = document.getElementById('guestName');
        if (!guestNameElement) return;
        
        let guestName = getQueryParam('to');
        
        // If no 'to' parameter, use default
        if (!guestName || guestName.trim() === '') {
            guestName = 'Bapak/Ibu/Saudara/i'; // Default
        } else {
            // Decode URL encoding (e.g., "Nama+Tamu" -> "Nama Tamu")
            guestName = decodeURIComponent(guestName.replace(/\+/g, ' '));
        }
        
        guestNameElement.textContent = guestName;
        
        // Save to localStorage for use in RSVP form
        try {
            localStorage.setItem('weddingGuestName', guestName);
        } catch (e) {
            console.log('LocalStorage not available');
        }
    };

    // Open invitation
    window.openInvitation = function() {
        const cover = document.getElementById('cover');
        const content = document.getElementById('content');
        
        if (!cover || !content) return;
        
        // Add exit animation to cover
        cover.style.animation = 'slideOut 1s forwards';
        
        // Show content after animation
        setTimeout(() => {
            cover.style.display = 'none';
            content.classList.remove('d-none');
            document.body.classList.add('content-loaded');
            
            // Initialize animations
            if (typeof initAnimations === 'function') {
                initAnimations();
            }
            
            // Start countdown
            if (typeof startCountdown === 'function') {
                startCountdown();
            }
            
            // Create floating elements
            if (typeof createFloatingElements === 'function') {
                createFloatingElements();
            }
            
            // Initialize gallery
            if (typeof initGallery === 'function') {
                initGallery();
            }
            
            // Play music
            setTimeout(() => {
                playMusic();
            }, 1000);
            
            // Smooth scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Update navbar
            updateNavbarOnScroll();
            
            // Add page transition class
            content.classList.add('page-transition');
        }, 1000);
    };

    // Initialize animations
    function initAnimations() {
        // Animate on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                }
            });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.couple-card, .event-card, .gallery-item, .wish-card').forEach(el => {
            observer.observe(el);
        });
    }

    // Update navbar on scroll
    function updateNavbarOnScroll() {
        const navbar = document.querySelector('.wedding-navbar');
        if (!navbar) return;
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Update active nav link
            updateActiveNavLink();
        });
    }

    // Update active nav link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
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

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Back to top button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Open directions in Google Maps
    window.openDirections = function(location) {
        let url;
        if (location === 'masjid') {
            url = 'https://maps.google.com/?q=Masjid+Al-Ikhlas+Jakarta';
        } else {
            url = 'https://maps.google.com/?q=Gedung+Balai+Kartini+Jakarta';
        }
        window.open(url, '_blank');
    };

    // Initialize everything
    loadGuestName();
    updateNavbarOnScroll();
    
    // Auto play when user interacts with the page
    document.addEventListener('click', function initAudio() {
        if (!musicPlaying && bgMusic) {
            playMusic();
        }
        document.removeEventListener('click', initAudio);
    });
});