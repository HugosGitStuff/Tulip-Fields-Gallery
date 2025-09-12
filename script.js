document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('imageGallery');
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const captionText = document.getElementById('imageCaption');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentImageIndex = 0;
    let images = [];

    // Function to add images to the gallery
    function addImagesToGallery(imageList) {
        images = imageList;
        gallery.innerHTML = '';
        
        imageList.forEach((img, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            
            const image = document.createElement('img');
            image.src = img.url;
            image.alt = img.caption;
            
            galleryItem.appendChild(image);
            gallery.appendChild(galleryItem);

            galleryItem.addEventListener('click', () => openModal(index));
        });
    }

    // Open modal with clicked image
    function openModal(index) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';  // Prevent background scrolling
        currentImageIndex = index;
        updateModalImage();
    }

    // Update modal image and caption
    function updateModalImage() {
        modalImg.src = images[currentImageIndex].url;
        captionText.textContent = images[currentImageIndex].caption;
    }

    // Close modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';  // Re-enable scrolling
    }

    closeBtn.addEventListener('click', closeModal);

    // Navigate to previous image
    prevBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateModalImage();
    });

    // Navigate to next image
    nextBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateModalImage();
    });

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (event) => {
        if (modal.style.display === 'block') {
            if (event.key === 'ArrowLeft') {
                currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
                updateModalImage();
            } else if (event.key === 'ArrowRight') {
                currentImageIndex = (currentImageIndex + 1) % images.length;
                updateModalImage();
            } else if (event.key === 'Escape') {
                closeModal();
            }
        }
    });

    // Add the tulip field images to the gallery
    addImagesToGallery([
        { url: 'images/2.jpg' },
        { url: 'images/6.jpg' },
        { url: 'images/7.jpg' },
        { url: 'images/10.jpg' },
        { url: 'images/11.jpg' },
        { url: 'images/12.jpg' },
        { url: 'images/13.jpg' },
        { url: 'images/14.jpg' },
        { url: 'images/15.jpg' },
        { url: 'images/16.jpg' },
        { url: 'images/17.jpg' },
        { url: 'images/18.jpg' },
        { url: 'images/19.jpg' },
        { url: 'images/20.jpg' }
    ]);

    // Make addImagesToGallery function globally accessible
    window.addImagesToGallery = addImagesToGallery;
});