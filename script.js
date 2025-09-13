// Carousel functionality
class PhotoCarousel {
    constructor() {
        this.currentIndex = 0;
        this.photos = [];
        this.captions = [];
        this.track = document.getElementById('carouselTrack');
        this.indicators = document.getElementById('carouselIndicators');
        this.caption = document.getElementById('carouselCaption');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        
        this.init();
    }
    
    init() {
        // Sample photos data - replace with your actual photos
        this.photos = [
            {
                src: 'photos/photo1.jpg',
                caption: 'This is me in my favorite place - exploring new adventures!'
            },
            {
                src: 'photos/photo2.jpg',
                caption: 'A moment of reflection during a peaceful walk in nature.'
            },
            {
                src: 'photos/photo3.jpg',
                caption: 'Celebrating life with friends and family.'
            },
            {
                src: 'photos/photo4.jpg',
                caption: 'Pursuing my passions and creative interests.'
            },
            {
                src: 'photos/photo5.jpg',
                caption: 'Learning and growing through new experiences.'
            }
        ];
        
        this.createCarousel();
        this.bindEvents();
        this.updateCarousel();
    }
    
    createCarousel() {
        // Create carousel slides
        this.track.innerHTML = '';
        this.indicators.innerHTML = '';
        
        this.photos.forEach((photo, index) => {
            // Create slide
            const slide = document.createElement('div');
            slide.className = 'carousel-slide';
            
            const img = document.createElement('img');
            img.src = photo.src;
            img.alt = `Photo ${index + 1}`;
            img.onerror = () => {
                // If image fails to load, show placeholder
                img.src = this.getPlaceholderImage();
            };
            
            slide.appendChild(img);
            this.track.appendChild(slide);
            
            // Create indicator
            const indicator = document.createElement('div');
            indicator.className = 'indicator';
            if (index === 0) indicator.classList.add('active');
            indicator.addEventListener('click', () => this.goToSlide(index));
            this.indicators.appendChild(indicator);
        });
    }
    
    getPlaceholderImage() {
        // Generate a placeholder image using a service
        const colors = ['667eea', '764ba2', 'f093fb', 'f5576c', '4facfe'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        return `https://via.placeholder.com/800x500/${color}/ffffff?text=Your+Photo+${this.currentIndex + 1}`;
    }
    
    bindEvents() {
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Auto-play functionality (optional)
        this.startAutoPlay();
        
        // Pause auto-play on hover
        const carouselWrapper = document.querySelector('.carousel-wrapper');
        carouselWrapper.addEventListener('mouseenter', () => this.stopAutoPlay());
        carouselWrapper.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    updateCarousel() {
        const translateX = -this.currentIndex * 100;
        this.track.style.transform = `translateX(${translateX}%)`;
        
        // Update indicators
        const indicators = this.indicators.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentIndex);
        });
        
        // Update caption
        if (this.photos[this.currentIndex]) {
            this.caption.textContent = this.photos[this.currentIndex].caption;
        }
    }
    
    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.photos.length;
        this.updateCarousel();
    }
    
    previousSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.photos.length) % this.photos.length;
        this.updateCarousel();
    }
    
    goToSlide(index) {
        this.currentIndex = index;
        this.updateCarousel();
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000); // Change slide every 5 seconds
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousel
    new PhotoCarousel();
    
    // Smooth scrolling for navigation
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(102, 126, 234, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            header.style.backdropFilter = 'none';
        }
    });
});

// Function to add new photos (for future use)
function addPhotoToCarousel(src, caption) {
    const carousel = window.photoCarousel;
    if (carousel) {
        carousel.photos.push({ src, caption });
        carousel.createCarousel();
        carousel.updateCarousel();
    }
}
