// Particles.js Configuration

document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles if container exists
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 100,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: "#ffd700"
                },
                shape: {
                    type: ["circle", "polygon"],
                    polygon: {
                        nb_sides: 5
                    },
                    stroke: {
                        width: 0,
                        color: "#000000"
                    }
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#ffffff",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "repulse"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 400,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 100,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }

    // Create floating decorative particles
    function createFloatingParticles() {
        const symbols = ['☪', '✦', '❋', '✿', '❤️', '🌸', '⭐', '✨'];
        const container = document.getElementById('particles-js') || document.body;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'decorative-particle';
            particle.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
            particle.style.cssText = `
                position: fixed;
                font-size: ${Math.random() * 20 + 10}px;
                color: ${Math.random() > 0.5 ? '#ffd700' : '#ffffff'};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                opacity: ${Math.random() * 0.5 + 0.2};
                pointer-events: none;
                z-index: 1;
                animation-delay: ${Math.random() * 5}s;
                animation-duration: ${Math.random() * 10 + 10}s;
            `;
            container.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, 30000);
        }
    }

    // Create interactive particles
    function createInteractiveParticles() {
        const sections = document.querySelectorAll('.hero-section, .event-section, .rsvp-section');
        
        sections.forEach(section => {
            for (let i = 0; i < 10; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle-interactive';
                particle.style.cssText = `
                    position: absolute;
                    width: ${Math.random() * 10 + 5}px;
                    height: ${Math.random() * 10 + 5}px;
                    background: ${Math.random() > 0.5 ? '#ffd700' : '#ffffff'};
                    border-radius: 50%;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    opacity: ${Math.random() * 0.3 + 0.1};
                    cursor: pointer;
                    transition: transform 0.3s ease;
                `;
                
                particle.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(1.5)';
                    this.style.opacity = '0.8';
                });
                
                particle.addEventListener('mouseleave', function() {
                    this.style.transform = 'scale(1)';
                    this.style.opacity = this.style.opacity;
                });
                
                particle.addEventListener('click', function() {
                    this.style.animation = 'pulse 0.5s';
                    setTimeout(() => {
                        this.style.animation = '';
                    }, 500);
                });
                
                section.appendChild(particle);
            }
        });
    }

    // Create particle connections
    function createParticleConnections() {
        const particles = document.querySelectorAll('.particle-interactive');
        
        particles.forEach((particle, index) => {
            if (index < particles.length - 1) {
                const nextParticle = particles[index + 1];
                const x1 = particle.offsetLeft + particle.offsetWidth / 2;
                const y1 = particle.offsetTop + particle.offsetHeight / 2;
                const x2 = nextParticle.offsetLeft + nextParticle.offsetWidth / 2;
                const y2 = nextParticle.offsetTop + nextParticle.offsetHeight / 2;
                
                const distance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
                
                if (distance < 200) {
                    const connection = document.createElement('div');
                    connection.className = 'particle-connection';
                    connection.style.cssText = `
                        position: absolute;
                        left: ${x1}px;
                        top: ${y1}px;
                        width: ${distance}px;
                        background: rgba(255, 215, 0, 0.1);
                        transform: rotate(${Math.atan2(y2 - y1, x2 - x1)}rad);
                        transform-origin: left center;
                    `;
                    
                    particle.parentNode.appendChild(connection);
                }
            }
        });
    }

    // Initialize all particle effects
    function initParticleEffects() {
        createFloatingParticles();
        createInteractiveParticles();
        
        // Refresh floating particles every 30 seconds
        setInterval(createFloatingParticles, 30000);
        
        // Update connections on resize
        window.addEventListener('resize', createParticleConnections);
    }

    // Start particle effects when invitation is opened
    window.addEventListener('contentLoaded', function() {
        initParticleEffects();
    });

    // Export functions
    window.createFloatingElements = createFloatingParticles;
});