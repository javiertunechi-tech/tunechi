// Example JavaScript functionality
console.log('script.js is loaded and working!');

// Dynamically add an external website link to the content section
const contentDiv = document.querySelector('.content');
if (contentDiv) {
    const extLink = document.createElement('a');
    extLink.href = 'https://www.Tunechi.com';
    extLink.target = '_blank';
    extLink.rel = 'noopener noreferrer';
    extLink.textContent = 'visit site';
    contentDiv.appendChild(extLink);
}
