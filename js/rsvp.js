// RSVP System

// Sample initial data (in real app, this would come from a database)
let rsvpData = {
    present: 42,
    absent: 8,
    doubt: 15,
    total: 65,
    wishes: [
        { 
            name: "Budi Santoso", 
            message: "Selamat atas pernikahannya! Semoga menjadi keluarga yang sakinah mawaddah warahmah.", 
            time: "2 hari lalu" 
        },
        { 
            name: "Sakinah", 
            message: "Alhamdulillah, semoga pernikahan ini berkah dan membawa kebahagiaan selalu.", 
            time: "1 minggu lalu" 
        },
        { 
            name: "Ahmad", 
            message: "Barakallahu lakuma wa baraka alaikuma wajama bainakuma fi khair.", 
            time: "3 hari lalu" 
        }
    ]
};

// Initialize RSVP system
function initRSVP() {
    updateRSVPStats();
    displayWishes();
    setupRSVPForm();
}

// Update RSVP statistics display
function updateRSVPStats() {
    // Update counts
    document.getElementById('presentCount').textContent = rsvpData.present;
    document.getElementById('absentCount').textContent = rsvpData.absent;
    document.getElementById('doubtCount').textContent = rsvpData.doubt;
    document.getElementById('totalGuests').textContent = rsvpData.total;
    
    // Update progress bars
    const total = rsvpData.present + rsvpData.absent + rsvpData.doubt;
    if (total > 0) {
        const presentPercent = (rsvpData.present / total) * 100;
        const absentPercent = (rsvpData.absent / total) * 100;
        const doubtPercent = (rsvpData.doubt / total) * 100;
        
        document.querySelector('.stat-present').style.width = presentPercent + '%';
        document.querySelector('.stat-absent').style.width = absentPercent + '%';
        document.querySelector('.stat-doubt').style.width = doubtPercent + '%';
    }
}

// Display wishes in the gallery
function displayWishes() {
    const container = document.getElementById('wishesContainer');
    if (!container) return;
    
    // Clear container
    container.innerHTML = '';
    
    // Add each wish
    rsvpData.wishes.forEach((wish, index) => {
        const wishElement = document.createElement('div');
        wishElement.className = 'col-md-6 col-lg-4 mb-4';
        wishElement.innerHTML = `
            <div class="wish-card">
                <p class="wish-text">"${wish.message}"</p>
                <div class="d-flex justify-content-between align-items-center mt-3">
                    <p class="wish-author mb-0"><strong>${wish.name}</strong></p>
                    <p class="wish-time mb-0">${wish.time}</p>
                </div>
            </div>
        `;
        container.appendChild(wishElement);
    });
    
    // Add fade in animation to new wishes
    const newWishes = container.querySelectorAll('.wish-card');
    newWishes.forEach(wish => {
        wish.classList.add('fade-in-up');
    });
}

// Setup RSVP form
function setupRSVPForm() {
    const form = document.getElementById('wishesForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        submitWishes();
    });
}

// Submit RSVP response
function submitRSVP(status) {
    const guestName = localStorage.getItem('weddingGuestName') || 'Tamu Undangan';
    
    // Update local data (in real app, this would be an API call)
    if (status === 'Hadir') {
        rsvpData.present++;
        showNotification('success', `Terima kasih ${guestName}! Kami tunggu kehadiran Anda.`);
    } else if (status === 'Tidak Hadir') {
        rsvpData.absent++;
        showNotification('info', `Terima kasih ${guestName} atas konfirmasinya.`);
    } else if (status === 'Masih Ragu') {
        rsvpData.doubt++;
        showNotification('warning', `Terima kasih ${guestName}, kami tunggu kepastiannya.`);
    }
    
    rsvpData.total++;
    
    // Update UI
    updateRSVPStats();
    
    // Create confetti for "Hadir" response
    if (status === 'Hadir' && typeof createConfetti === 'function') {
        createConfetti();
    }
    
    // Here you would normally send data to server
    // Example: sendToServer({ name: guestName, status: status });
}

// Submit wishes/message
function submitWishes() {
    const messageInput = document.getElementById('guestMessage');
    const message = messageInput.value.trim();
    const guestName = localStorage.getItem('weddingGuestName') || 'Tamu Undangan';
    
    // Validate message
    if (message.length < 2) {
        showNotification('error', 'Mohon tulis ucapan minimal 2 karakter.');
        messageInput.focus();
        return;
    }
    
    // Add to wishes array
    const newWish = {
        name: guestName,
        message: message,
        time: 'Baru saja'
    };
    
    rsvpData.wishes.unshift(newWish); // Add to beginning
    
    // Update display
    displayWishes();
    
    // Clear input
    messageInput.value = '';
    
    // Show success message
    showNotification('success', 'Ucapan Anda telah terkirim! Terima kasih atas doanya.');
    
    // Create confetti
    if (typeof createConfetti === 'function') {
        createConfetti();
    }
    
    // Here you would normally send data to server
    // Example: sendToServer({ name: guestName, message: message });
}

// Show notification
function showNotification(type, message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#28a745' : 
                     type === 'error' ? '#dc3545' : 
                     type === 'warning' ? '#ffc107' : '#17a2b8'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        transform: translateX(150%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Simulate sending data to server (for demo purposes)
function sendToServer(data) {
    console.log('Sending to server:', data);
    
    // In a real app, you would use fetch() to send data to your backend
    /*
    fetch('/api/rsvp', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });
    */
}

// Initialize RSVP when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize when content is loaded
    window.addEventListener('contentLoaded', function() {
        initRSVP();
    });
});

// Export functions
window.submitRSVP = submitRSVP;
window.submitWishes = submitWishes;