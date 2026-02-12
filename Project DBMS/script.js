document.addEventListener('DOMContentLoaded', () => {
    console.log("MindCare Script Loaded Successfully");

    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');

    // Attach function to window so HTML 'onclick' can find it
    window.openModal = function(type) {
        if (!overlay || !content) return;

        overlay.style.display = 'flex';

        if (type === 'student-signup') {
            content.innerHTML = `
                <div class="form-header">
                    <h2>Student Registration</h2>
                    <p>Join our community to find support.</p>
                </div>
                <form onsubmit="handleSubmit(event)">
                    <input type="text" placeholder="Full Name" required>
                    <input type="email" placeholder="Student Email ID" required>
                    <input type="password" placeholder="Create Password" required>
                    <button type="submit" class="btn-primary">Create Account</button>
                </form>`;
        } else if (type === 'doctor-signup') {
            content.innerHTML = `
                <div class="form-header">
                    <h2>Professional Registration</h2>
                    <p>Verification is required for medical safety.</p>
                </div>
                <form onsubmit="handleSubmit(event)">
                    <input type="text" placeholder="Full Name" required>
                    <input type="email" placeholder="Work Email ID" required>
                    <input type="text" placeholder="Medical License Number" required>
                    <label style="display:block; font-size:12px; margin-top:10px;">Upload Proof of Certification (PDF/JPG)</label>
                    <input type="file" required>
                    <button type="submit" class="btn-secondary">Submit for Verification</button>
                </form>`;
        } else if (type === 'login') {
            content.innerHTML = `
                <h2>Welcome Back</h2>
                <form onsubmit="handleSubmit(event)">
                    <input type="email" placeholder="Email ID" required>
                    <input type="password" placeholder="Password" required>
                    <button type="submit" class="btn-primary">Login</button>
                </form>`;
        }
    };

    window.closeModal = function() {
        overlay.style.display = 'none';
    };

    window.handleSubmit = function(event) {
        event.preventDefault();
        alert("Form submitted! In a live app, this would connect to your database.");
        closeModal();
    };

    // Close modal when clicking outside the content box
    window.onclick = function(event) {
        if (event.target === overlay) {
            closeModal();
        }
    };
});