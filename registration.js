document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.terms) {
        alert('Please accept the terms and conditions');
        return;
    }
    
    // Show success message
    showSuccessMessage();
    
    // Reset form
    this.reset();
});

function showSuccessMessage() {
    const container = document.querySelector('.form-container');
    const successHTML = `
        <div class="success-message">
            <h2 style="color: #800020;">Registration Successful!</h2>
            <p>Thank you for joining our Bharatanatyam family. We will contact you soon with further details.</p>
            <div style="margin: 2rem 0;">
                <div style="font-size: 3rem; color: #d4af37;">🙏</div>
            </div>
            <a href="index.html" class="submit-btn" style="display: inline-block; text-decoration: none; text-align: center;">
                Return to Home
            </a>
        </div>
    `;
    
    container.innerHTML = successHTML;
}

// Smooth navigation for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', e => {
        if (link.getAttribute('href').includes('#')) {
            e.preventDefault();
            const targetId = link.getAttribute('href').split('#')[1];
            if (targetId) {
                window.location.href = `index.html#${targetId}`;
            }
        }
    });
});