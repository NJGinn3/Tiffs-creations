// JavaScript for TIFF's Creations website
//
// This script randomises the animation durations and delays of the steam
// puffs to create a more organic rising smoke effect on each page load.

document.addEventListener('DOMContentLoaded', () => {
    const puffs = document.querySelectorAll('#steam .steam');
    puffs.forEach(puff => {
        // Randomise animation duration between 6 and 12 seconds
        const duration = 6 + Math.random() * 6;
        // Randomise animation delay up to 6 seconds
        const delay = Math.random() * 6;
        puff.style.animationDuration = `${duration}s`;
        puff.style.animationDelay = `${delay}s`;
    });
});