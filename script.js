// ===== MOBILE HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked (on mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== CONTACT FORM HANDLING =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page refresh
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const status = document.getElementById('formStatus');
    
    // Simple validation
    if (!name || !email || !message) {
        status.textContent = '⚠️ Please fill in all fields.';
        status.style.color = 'red';
        return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
        status.textContent = '⚠️ Please enter a valid email address.';
        status.style.color = 'red';
        return;
    }
    
    // Success message
    status.textContent = '✅ Thank you, ' + name + '! Your message has been sent.';
    status.style.color = 'green';
    
    // Reset form
    this.reset();
    
    // Clear status after 5 seconds
    setTimeout(() => {
        status.textContent = '';
    }, 5000);
});

// ===== SMOOTH SCROLLING FOR NAV LINKS (optional extra) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});