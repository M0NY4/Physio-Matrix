document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Scroll Animations (Intersection Observer) ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1
    });
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // --- 2. Active Navigation Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-20% 0px -80% 0px'
    });
    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // --- 3. UPDATED Contact Form Submission ---
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');
    const submitButton = contactForm.querySelector('button[type="submit"]');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission

            const formData = new FormData(contactForm);
            const originalButtonText = submitButton.innerHTML;
            
            // Give user feedback that something is happening
            submitButton.disabled = true;
            submitButton.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Submitting...`;

            // Step A: Send Data to Your Email via Formspree
            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    // Show success message ON THE PAGE
                    formStatus.innerHTML = `
                        <div class="alert alert-success" role="alert">
                            <strong>Thank You!</strong> Your appointment request has been received. We will contact you on WhatsApp shortly.
                        </div>
                    `;
                    contactForm.reset(); // Clear the form
                } else {
                    // Handle server errors
                    throw new Error('Network response was not ok.');
                }
            }).catch(error => {
                // Handle network or other errors
                console.error('Form submission error:', error);
                formStatus.innerHTML = `
                    <div class="alert alert-danger" role="alert">
                        Oops! Something went wrong. Please try again or contact us directly.
                    </div>
                `;
            }).finally(() => {
                // Re-enable the button and restore its text
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;

                // Optional: Clear the status message after a few seconds
                setTimeout(() => {
                    formStatus.innerHTML = '';
                }, 6000);
            });
        });
    }
});