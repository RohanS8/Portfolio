src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"

// Animate progress bars when page loads
        window.addEventListener('load', () => {
            const progressBars = document.querySelectorAll('.progress-bar');
            
            setTimeout(() => {
                progressBars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth + '%';
                });
            }, 200);
        });

        // Optional: Animate on scroll
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target.querySelector('.progress-bar');
                    if (progressBar) {
                        const targetWidth = progressBar.getAttribute('data-width');
                        progressBar.style.width = targetWidth + '%';
                    }
                }
            });
        }, observerOptions);

        // Observe all skill cards
        document.querySelectorAll('.skill-card').forEach(card => {
            observer.observe(card);
        });

// Initialize EmailJS with your public key
(function() {
    emailjs.init('Mh2oA-PyhdZn0SdzQ'); // Replace with your actual public key
})();

// Handle form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const form = e.target;
    const formData = new FormData(form);
    
    // Get input values
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;
    
    // Prepare template parameters
    const templateParams = {
        from_name: name,
        from_email: email,
        message: message,
        to_name: 'Rohandeep Singh' // Replace with your name
    };
    
    // Get the submit button to show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Send email using EmailJS
    emailjs.send('service_jnlln2e', 'template_p6j462h', templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            
            // Show success message
            alert('Message sent successfully!');
            
            // Reset form
            form.reset();
            
        }, function(error) {
            console.log('FAILED...', error);
            
            // Show error message
            alert('Failed to send message. Please try again.');
            
        })
        .finally(function() {
            // Reset button state
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        });
});

function handleClick(type) {
            const card = event.currentTarget;
            
            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(168, 85, 247, 0.3)';
            ripple.style.width = ripple.style.height = '10px';
            ripple.style.transform = 'translate(-50%, -50%)';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'ripple 0.6s ease-out';
            
            const rect = card.getBoundingClientRect();
            ripple.style.left = (event.clientX - rect.left) + 'px';
            ripple.style.top = (event.clientY - rect.top) + 'px';
            
            card.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
            
            // Handle different click types
            if (type === 'location') {
                window.open('https://maps.app.goo.gl/6UdURtbdwzFqdNTF7', '_blank');
            }
        }
        
        // Add ripple animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    width: 200px;
                    height: 200px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Add subtle parallax effect on mouse move
        document.addEventListener('mousemove', (e) => {
            const cards = document.querySelectorAll('.card');
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            cards.forEach((card, index) => {
                const offsetX = (x - 0.5) * 10 * (index + 1);
                const offsetY = (y - 0.5) * 10 * (index + 1);
                card.style.transform = `perspective(1000px) rotateY(${offsetX * 0.1}deg) rotateX(${-offsetY * 0.1}deg)`;
            });
        });
        
        // Reset transform on mouse leave
        document.addEventListener('mouseleave', () => {
            document.querySelectorAll('.card').forEach(card => {
                card.style.transform = '';
            });
        });
