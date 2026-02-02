document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    clearErrors();

    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    let isValid = true;

    if (name === "") {
        showError('nameError', 'Full name is required.');
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError('emailError', 'Please enter a valid email address.');
        isValid = false;
    }

    if (password.length < 8) {
        showError('passError', 'Password must be at least 8 characters long.');
        isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        this.reset();
    }
});

function showError(id, message) {
    const element = document.getElementById(id);
    element.innerText = message;
    element.style.display = 'block';
}

function clearErrors() {
    const errors = document.querySelectorAll('.error-text');
    errors.forEach(error => error.style.display = 'none');
}