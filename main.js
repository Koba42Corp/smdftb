document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('complaintForm');
    const overlay = document.getElementById('overlay');
    const closeBtn = document.getElementById('closeOverlay');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Change button state to simulate "processing"
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'SHREDDING...';
        submitBtn.style.opacity = '0.7';

        // Simulate a delay for the "processing"
        setTimeout(() => {
            // Show the success overlay
            overlay.style.display = 'flex';
            
            // Reset button
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
            submitBtn.style.opacity = '1';
            
            // Clear the form
            form.reset();
        }, 1500);
    });

    closeBtn.addEventListener('click', () => {
        overlay.style.display = 'none';
    });

    // Add some random movement to the background emojis on mouse move
    document.addEventListener('mousemove', (e) => {
        const citruses = document.querySelectorAll('.citrus-float');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        citruses.forEach((citrus, index) => {
            const factor = (index + 1) * 20;
            const moveX = (x - 0.5) * factor;
            const moveY = (y - 0.5) * factor;
            citrus.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${moveX}deg)`;
        });
    });
});
