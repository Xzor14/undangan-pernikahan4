// Invitation Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize invitation
    initInvitation();
    
    // Initialize audio
    initAudio();
    
    // Initialize theme toggle
    initThemeToggle();
    
    // Initialize back to top button
    initBackToTop();
    
    // Initialize navigation
    initNavigation();
});

// Initialize invitation
function initInvitation() {
    // Start countdown
    startCountdown();
    
    // Load gallery
    loadGallery();
    
    // Load wishes
    loadWishes();
    
    // Initialize map tabs
    initMapTabs();
    
    // Add scroll animations
    initScrollAnimations();
}

// Start countdown
function startCountdown() {
    const weddingDate = new Date('March 15, 2025 08:00:00').getTime();
    const countdownElement = document.getElementById('countdown');
    
    if (!countdownElement) return;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = weddingDate - now;
        
        if (timeLeft < 0) {
            countdownElement.innerHTML = `
                <div class="countdown-item">
                    <div class="countdown-number">00</div>
                    <div class="countdown-label">Hari</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-number">00</div>
                    <div class="countdown-label">Jam</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-number">00</div>
                    <div class="countdown-label">Menit</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-number">00</div>
                    <div class="countdown-label">Detik</div>
                </div>
            `;
            return;
        }
        
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        countdownElement.innerHTML = `
            <div class="countdown-item">
                <div class="countdown-number">${days.toString().padStart(2, '0')}</div>
                <div class="countdown-label">Hari</div>
            </div>
            <div class="countdown-item">
                <div class="countdown-number">${hours.toString().padStart(2, '0')}</div>
                <div class="countdown-label">Jam</div>
            </div>
            <div class="countdown-item">
                <div class="countdown-number">${minutes.toString().padStart(2, '0')}</div>
                <div class="countdown-label">Menit</div>
            </div>
            <div class="countdown-item">
                <div class="countdown-number">${seconds.toString().padStart(2, '0')}</div>
                <div class="countdown-label">Detik</div>
            </div>
        `;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Load gallery
function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    const galleryData = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            title: 'Momen Pre-Wedding',
            description: 'Foto di taman bunga'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            title: 'Sesi Foto Formal',
            description: 'Di studio foto'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            title: 'Malam Pertunangan',
            description: 'Acara lamaran'
        },
        {
            id: 4,
            image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            title: 'Bersama Keluarga',
            description: 'Foto keluarga besar'
        },
        {
            id: 5,
            image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            title: 'Candid Moments',
            description: 'Momen spontan'
        },
        {
            id: 6,
            image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            title: 'Persiapan Pernikahan',
            description: 'Fitting baju pengantin'
        }
    ];
    
    galleryGrid.innerHTML = '';
    
    galleryData.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-aos', 'fade-up');
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="gallery-img">
            <div class="gallery-overlay">
                <div class="gallery-caption">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                </div>
            </div>
        `;
        
        galleryGrid.appendChild(galleryItem);
    });
}

// Load wishes
function loadWishes() {
    const wishesContainer = document.getElementById('wishesContainer');
    if (!wishesContainer) return;
    
    const wishesData = [
        {
            id: 1,
            name: 'Budi Santoso',
            message: 'Selamat atas pernikahannya! Semoga menjadi keluarga yang sakinah mawaddah warahmah dan selalu diberikan kebahagiaan.',
            time: '2 hari lalu'
        },
        {
            id: 2,
            name: 'Sakinah',
            message: 'Alhamdulillah, semoga pernikahan ini berkah dan membawa kebahagiaan selalu untuk kalian berdua.',
            time: '1 minggu lalu'
        },
        {
            id: 3,
            name: 'Ahmad Wijaya',
            message: 'Barakallahu lakuma wa baraka alaikuma wajama bainakuma fi khair. Selamat menempuh hidup baru.',
            time: '3 hari lalu'
        },
        {
            id: 4,
            name: 'Ratna Dewi',
            message: 'Semoga pernikahan kalian penuh berkah dan menjadi keluarga yang harmonis selamanya.',
            time: '5 hari lalu'
        }
    ];
    
    wishesContainer.innerHTML = '';
    
    wishesData.forEach(wish => {
        const wishElement = document.createElement('div');
        wishElement.className = 'wish-card';
        wishElement.setAttribute('data-aos', 'fade-up');
        wishElement.innerHTML = `
            <div class="wish-content">
                ${wish.message}
            </div>
            <div class="wish-author">
                <div class="author-info">
                    <h4>${wish.name}</h4>
                    <p>Tamu Undangan</p>
                </div>
                <div class="wish-time">${wish.time}</div>
            </div>
        `;
        
        wishesContainer.appendChild(wishElement);
    });
}

// Initialize map tabs
function initMapTabs() {
    const mapTabs = document.querySelectorAll('.map-tab');
    
    mapTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const location = this.dataset.location;
            
            // Update active tab
            mapTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding map
            document.querySelectorAll('.map-placeholder').forEach(map => {
                map.style.display = 'none';
            });
            
            const targetMap = document.getElementById(`map${location.charAt(0).toUpperCase() + location.slice(1)}`);
            if (targetMap) {
                targetMap.style.display = 'block';
            }
        });
    });
}

// Initialize audio
function initAudio() {
    const audio = document.getElementById('backgroundAudio');
    const audioToggle = document.getElementById('audioToggle');
    
    if (!audio || !audioToggle) return;
    
    let isPlaying = false;
    
    // Set volume
    audio.volume = 0.3;
    
    // Audio toggle
    audioToggle.addEventListener('click', function() {
        if (isPlaying) {
            audio.pause();
            this.innerHTML = '<i class="fas fa-volume-mute"></i>';
            isPlaying = false;
        } else {
            audio.play().then(() => {
                this.innerHTML = '<i class="fas fa-volume-up"></i>';
                isPlaying = true;
            }).catch(e => {
                console.log('Audio play prevented:', e);
                // Request user interaction
                alert('Klik tombol audio untuk memutar musik');
            });
        }
    });
    
    // Auto play on user interaction
    document.addEventListener('click', function initAudioOnInteraction() {
        if (!isPlaying) {
            audio.play().then(() => {
                isPlaying = true;
                audioToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
            }).catch(e => {
                console.log('Autoplay prevented');
            });
        }
        document.removeEventListener('click', initAudioOnInteraction);
    });
}

// Initialize theme toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (!themeToggle) return;
    
    // Check for saved theme
    const savedTheme = localStorage.getItem('weddingTheme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    // Theme toggle
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-theme');
        
        if (body.classList.contains('dark-theme')) {
            this.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('weddingTheme', 'dark');
        } else {
            this.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('weddingTheme', 'light');
        }
    });
}

// Initialize back to top
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (!backToTop) return;
    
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

// Initialize navigation
function initNavigation() {
    const nav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!nav) return;
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 100) {
            nav.style.background = 'rgba(255, 255, 255, 0.98)';
            nav.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.boxShadow = 'none';
        }
        
        // Update active nav link
        updateActiveNavLink(navLinks);
    });
    
    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// Update active nav link
function updateActiveNavLink(navLinks) {
    let currentSection = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.pageYOffset >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Initialize scroll animations
function initScrollAnimations() {
    // Add scroll-triggered animations
    const elements = document.querySelectorAll('.scroll-animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Export functions
window.initInvitation = initInvitation;