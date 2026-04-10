// Simple amount selector
const buttons = document.querySelectorAll('.amt-btn');
let donationValue = "25";

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Clear active states
        buttons.forEach(b => b.classList.remove('active'));
        // Add active state to clicked
        btn.classList.add('active');
        donationValue = btn.getAttribute('data-amt');
    });
});

// Mock donation trigger
document.getElementById('donate-trigger').addEventListener('click', () => {
    alert(`Thank you for your generosity! You are donating $${donationValue} to help our animals.`);
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = "10px 0";
    } else {
        navbar.style.padding = "20px 0";
    }
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // In a real app, you would use Fetch API to send this data to a server
    alert("Thank you! Your message has been sent. Our team will get back to you shortly.");
    contactForm.reset();
});