// Countdown Timer

function startCountdown() {
    const weddingDate = new Date('March 15, 2026 08:00:00').getTime();
    const countdownDisplay = document.getElementById('countdownDisplay');
    const countdownSimple = document.getElementById('countdown');
    
    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = weddingDate - now;
        
        // If wedding date has passed
        if (timeLeft < 0) {
            if (countdownDisplay) {
                countdownDisplay.innerHTML = '<h4 class="text-gold">🎉 Hari Bahagia Telah Tiba! 🎉</h4>';
            }
            if (countdownSimple) {
                countdownSimple.innerHTML = '<h4 class="text-gold">Acara Sedang Berlangsung!</h4>';
            }
            return;
        }
        
        // Calculate time units
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        // Update detailed countdown display
        if (countdownDisplay) {
            countdownDisplay.innerHTML = `
                <div class="countdown-box">
                    <span>${days.toString().padStart(2, '0')}</span>
                    <small>Hari</small>
                </div>
                <div class="countdown-box">
                    <span>${hours.toString().padStart(2, '0')}</span>
                    <small>Jam</small>
                </div>
                <div class="countdown-box">
                    <span>${minutes.toString().padStart(2, '0')}</span>
                    <small>Menit</small>
                </div>
                <div class="countdown-box">
                    <span>${seconds.toString().padStart(2, '0')}</span>
                    <small>Detik</small>
                </div>
            `;
        }
        
        // Update simple countdown display
        if (countdownSimple) {
            countdownSimple.innerHTML = `
                <div class="countdown-item">
                    <div class="countdown-number">${days}</div>
                    <div class="countdown-label">Hari</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-number">${hours}</div>
                    <div class="countdown-label">Jam</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-number">${minutes}</div>
                    <div class="countdown-label">Menit</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-number">${seconds}</div>
                    <div class="countdown-label">Detik</div>
                </div>
            `;
        }
        
        // Add animation to changing numbers
        if (countdownDisplay) {
            const boxes = countdownDisplay.querySelectorAll('.countdown-box span');
            boxes.forEach(box => {
                box.classList.add('pulse');
                setTimeout(() => {
                    box.classList.remove('pulse');
                }, 300);
            });
        }
    }
    
    // Initial update
    updateCountdown();
    
    // Update every second
    const countdownInterval = setInterval(updateCountdown, 1000);
    
    // Store interval for cleanup if needed
    window.weddingCountdownInterval = countdownInterval;
}

// Stop countdown if needed
function stopCountdown() {
    if (window.weddingCountdownInterval) {
        clearInterval(window.weddingCountdownInterval);
    }
}

// Calculate time until next update
function getNextUpdateTime() {
    const now = new Date();
    const nextSecond = new Date(now);
    nextSecond.setMilliseconds(1000 - now.getMilliseconds());
    return nextSecond.getTime() - now.getTime();
}

// Initialize countdown when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Don't start countdown until invitation is opened
    // It will be called from main.js when invitation opens
});

// Export function
window.startCountdown = startCountdown;