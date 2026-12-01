// ==================== MOBILE MENU TOGGLE ====================
// Mobile menu button aur links ko select karna
const menuToggle = document.getElementById('menu-toggle');
const navLinksContainer = document.getElementById('nav-links');

// Button par click karne par mobile menu kholna ya band karna
if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
    });
}

// ==================== 1. NAVBAR SMOOTH SCROLL ====================
// Navbar ke tamam links ko select karna
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        // Default jump behavior ko rokna
        event.preventDefault();

        // Jis section par jana hai uski ID nikalna (e.g. #menu)
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        // Agar section maujood ho to smoothly scroll karna
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }

        // Mobile menu agar khula ho to click ke baad band kar dena
        if (navLinksContainer) {
            navLinksContainer.classList.remove('active');
        }
    });
});

// ==================== 2 & 3. CONTACT FORM VALIDATION & MESSAGE ====================
// Contact form ko select karna
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    // Message dikhane ke liye ek paragraph element banana
    const statusMessage = document.createElement('p');
    statusMessage.style.marginTop = '15px';
    statusMessage.style.fontWeight = '600';
    contactForm.appendChild(statusMessage);

    contactForm.addEventListener('submit', (event) => {
        // Form submit hone par page reload hone se rokna
        event.preventDefault();

        // Teeno fields ki value lena aur extra spaces hatana (.trim)
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Check karna ke koi field khali to nahi hai
        if (name === '' || email === '' || message === '') {
            statusMessage.textContent = 'Baraye meharbani tamam fields pur karein.';
            statusMessage.style.color = '#C62828';
            return; // Khali hone par yahan ruk jana, submit nahi hoga
        }

        // Sab fields sahi hone par shukriya ka message dikhana
        statusMessage.textContent = 'Shukriya! Hum jald rabta karenge';
        statusMessage.style.color = '#2E7D32';

        // Form ko wapas khali (reset) kar dena
        contactForm.reset();
    });
}
