// =========================================
// DARK MODE TOGGLE WITH LOCAL STORAGE
// =========================================
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved preference or system default
const savedTheme = localStorage.getItem('theme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
    htmlElement.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️ Light';
} else {
    themeToggle.textContent = '🌙 Dark';
}

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️ Light' : '🌙 Dark';
});

// =========================================
// MOBILE HAMBURGER MENU
// =========================================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// =========================================
// ACTIVE PAGE INDICATOR
// =========================================
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
    }
});
// =========================================
// CONTACT FORM HANDLER (Prevents Redirect & Resets Form)
// =========================================
const contactForm = document.getElementById('contact-form');

// We only run this if the form actually exists on the page
if (contactForm) {
    const successMessage = document.getElementById('success-message');

    contactForm.addEventListener('submit', async function(event) {
        event.preventDefault(); // THIS stops the page from reloading/redirecting

        const data = new FormData(contactForm);

        // Send the data to Formspree behind the scenes
        const response = await fetch(contactForm.action, {
            method: contactForm.method,
            body: data,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            // THIS is the magic line that clears the text boxes
            contactForm.reset(); 
            
            // Show the custom success message
            successMessage.style.display = 'block';
            
            // Hide the message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        } else {
            alert('Oops! There was a problem sending your message. Please try again.');
        }
    });
}