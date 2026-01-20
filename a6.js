const container = document.getElementById('imageContainer');
const spotlight = document.getElementById('spotlight');
let spotlightSize = 150; // Initial radius in pixels
const MIN_SIZE = 10; // Minimum dimension allowed

// 1. Move Spotlight with Mouse
container.addEventListener('mousemove', (e) => {
    updateSpotlight(e.clientX, e.clientY);
});

// 2. Resize Spotlight with Mouse Wheel (Zoom)
container.addEventListener('wheel', (e) => {
    e.preventDefault(); // Prevent page scrolling
    
    // Adjust size based on scroll direction
    if (e.deltaY < 0) {
        spotlightSize += 10; // Zoom in (larger)
    } else {
        spotlightSize -= 10; // Zoom out (smaller)
    }
    
    // Enforce Minimum Size
    if (spotlightSize < MIN_SIZE) spotlightSize = MIN_SIZE;
    
    // Update position and size immediately
    updateSpotlight(e.clientX, e.clientY);
}, { passive: false });

function updateSpotlight(x, y) {
    const rect = container.getBoundingClientRect();
    
    // Calculate mouse position relative to container
    const mouseX = x - rect.left;
    const mouseY = y - rect.top;
    
    // Update the radial gradient CSS with new position and size
    spotlight.style.background = `radial-gradient(circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.4) 0px, rgba(255, 255, 255, 0.1) ${spotlightSize}px, rgba(0,0,0,0.8) ${spotlightSize + 50}px)`;
}
