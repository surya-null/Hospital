// validation.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('complaintForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const complaintInput = document.getElementById('complaint');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const complaintError = document.getElementById('complaintError');

    // Name validation
    function validateName() {
        const name = nameInput.value.trim();
        if (name === '') {
            nameError.textContent = 'Name is required.';
            return false;
        }
        if (name.length < 2) {
            nameError.textContent = 'Name must be at least 2 characters long.';
            return false;
        }
        if (!/^[a-zA-Z\s]+$/.test(name)) {
            nameError.textContent = 'Name can only contain letters and spaces.';
            return false;
        }
        nameError.textContent = '';
        return true;
    }

    // Email validation
    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            emailError.textContent = 'Email is required.';
            return false;
        }
        if (!emailRegex.test(email)) {
            emailError.textContent = 'Please enter a valid email address.';
            return false;
        }
        emailError.textContent = '';
        return true;
    }

    // Phone validation
    function validatePhone() {
        const phone = phoneInput.value.trim();
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (phone === '') {
            phoneError.textContent = 'Phone number is required.';
            return false;
        }
        if (!phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
            phoneError.textContent = 'Please enter a valid phone number.';
            return false;
        }
        phoneError.textContent = '';
        return true;
    }

    // Complaint validation
    function validateComplaint() {
        const complaint = complaintInput.value.trim();
        if (complaint === '') {
            complaintError.textContent = 'Complaint details are required.';
            return false;
        }
        if (complaint.length < 10) {
            complaintError.textContent = 'Please provide more details (at least 10 characters).';
            return false;
        }
        complaintError.textContent = '';
        return true;
    }

    // Real-time validation
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    phoneInput.addEventListener('blur', validatePhone);
    complaintInput.addEventListener('blur', validateComplaint);

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isComplaintValid = validateComplaint();

        if (isNameValid && isEmailValid && isPhoneValid && isComplaintValid) {
            // Here you would typically send the data to a server
            alert('Thank you for your feedback. Your complaint has been submitted successfully.');
            form.reset();
        } else {
            alert('Please correct the errors in the form before submitting.');
        }
    });
});