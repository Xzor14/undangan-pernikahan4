// Gallery System

// Sample gallery data
const galleryData = [
    {
        id: 1,
        src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        alt: 'Pre-wedding photo 1',
        category: 'prewedding'
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        alt: 'Pre-wedding photo 2',
        category: 'prewedding'
    },
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        alt: 'Engagement photo 1',
        category: 'engagement'
    },
    {
        id: 4,
        src: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        alt: 'Engagement photo 2',
        category: 'engagement'
    },
    {
        id: 5,
        src: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        alt: 'Couple photo 1',
        category: 'couple'
    },
    {
        id: 6,
        src: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        alt: 'Couple photo 2',
        category: 'couple'
    }
];

// Initialize gallery
function initGallery() {
    loadGalleryImages();
    setupGalleryModal();
}

// Load gallery images
function loadGalleryImages() {
    const container = document.getElementById('galleryContainer');
    if (!container) return;
    
    // Clear container
    container.innerHTML = '';
    
    // Create gallery items
    galleryData.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'col-md-4 col-lg-3 mb-4';
        galleryItem.innerHTML = `
            <div class="gallery-item" data-bs-toggle="modal" data-bs-target="#galleryModal" 
                 onclick="openGalleryImage(${index})">
                <img src="${item.src}" 
                     alt="${item.alt}" 
                     class="img-fluid rounded"
                     loading="lazy">
                <div class="gallery-overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
            </div>
        `;
        container.appendChild(galleryItem);
    });
    
    // Add hover effects
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.querySelector('img').style.transform = 'scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.querySelector('img').style.transform = 'scale(1)';
        });
    });
}

// Setup gallery modal
function setupGalleryModal() {
    // Create modal if it doesn't exist
    if (!document.getElementById('galleryModal')) {
        const modalHTML = `
            <div class="modal fade" id="galleryModal" tabindex="-1" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered modal-lg">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body text-center p-0">
                            <img id="modalImage" src="" alt="" class="img-fluid">
                        </div>
                        <div class="modal-footer border-0 justify-content-between">
                            <button class="btn btn-gold" onclick="prevImage()">
                                <i class="fas fa-chevron-left me-2"></i>Sebelumnya
                            </button>
                            <button class="btn btn-gold" onclick="nextImage()">
                                Selanjutnya<i class="fas fa-chevron-right ms-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
}

// Open gallery image in modal
let currentImageIndex = 0;

window.openGalleryImage = function(index) {
    currentImageIndex = index;
    const item = galleryData[index];
    const modalImage = document.getElementById('modalImage');
    
    if (modalImage && item) {
        modalImage.src = item.src;
        modalImage.alt = item.alt;
    }
};

// Navigate to previous image
window.prevImage = function() {
    currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
    const item = galleryData[currentImageIndex];
    const modalImage = document.getElementById('modalImage');
    
    if (modalImage && item) {
        modalImage.src = item.src;
        modalImage.alt = item.alt;
        modalImage.classList.add('fade-out');
        
        setTimeout(() => {
            modalImage.classList.remove('fade-out');
        }, 300);
    }
};

// Navigate to next image
window.nextImage = function() {
    currentImageIndex = (currentImageIndex + 1) % galleryData.length;
    const item = galleryData[currentImageIndex];
    const modalImage = document.getElementById('modalImage');
    
    if (modalImage && item) {
        modalImage.src = item.src;
        modalImage.alt = item.alt;
        modalImage.classList.add('fade-out');
        
        setTimeout(() => {
            modalImage.classList.remove('fade-out');
        }, 300);
    }
};

// Add CSS for gallery overlay
function addGalleryStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .gallery-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(10, 77, 60, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
            border-radius: 10px;
        }
        
        .gallery-item:hover .gallery-overlay {
            opacity: 1;
        }
        
        .gallery-overlay i {
            color: white;
            font-size: 2rem;
        }
        
        .modal-image {
            transition: opacity 0.3s ease;
        }
        
        .fade-out {
            opacity: 0;
        }
    `;
    document.head.appendChild(style);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    addGalleryStyles();
    
    // Initialize when content is loaded
    window.addEventListener('contentLoaded', function() {
        initGallery();
    });
});

// Export function
window.initGallery = initGallery;