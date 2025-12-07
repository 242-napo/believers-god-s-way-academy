// Student Admission Form Validation

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("admissionForm");

  form.addEventListener("submit", function (e) {
    // Get form values
    const fullname = document.getElementById("fullname").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    // Full name validation
    if (fullname.length < 3) {
      alert("Please enter a valid full name.");
      e.preventDefault();
      return;
    }

    // Date of birth check
    if (dob === "") {
      alert("Please select date of birth.");
      e.preventDefault();
      return;
    }

    // Gender check
    if (gender === "") {
      alert("Please select gender.");
      e.preventDefault();
      return;
    }

    // Phone number validation (basic)
    if (phone !== "" && phone.length < 10) {
      alert("Phone number must be at least 10 digits.");
      e.preventDefault();
      return;
    }

    // Email validation
    if (email !== "" && !validateEmail(email)) {
      alert("Please enter a valid email address.");
      e.preventDefault();
      return;
    }

    // Success message
    alert("Form validated successfully. Submitting data...");
  });
});

// Guardian Information Form Validation

document.addEventListener("DOMContentLoaded", function () {
  const guardianForm = document.getElementById("guardianForm");

  if (!guardianForm) return; // safety check

  guardianForm.addEventListener("submit", function (e) {

    const fullname = document.getElementById("g_fullname").value.trim();
    const relationship = document.getElementById("relationship").value;
    const phone = document.getElementById("g_phone").value.trim();
    const email = document.getElementById("g_email").value.trim();
    const occupation = document.getElementById("occupation").value.trim();
    const address = document.getElementById("g_address").value.trim();

    // Full name validation
    if (fullname.length < 3) {
      alert("Please enter guardian's full name.");
      e.preventDefault();
      return;
    }

    // Relationship validation
    if (relationship === "") {
      alert("Please select relationship to student.");
      e.preventDefault();
      return;
    }

    // Phone number validation
    if (phone.length < 10) {
      alert("Please enter a valid phone number (at least 10 digits).");
      e.preventDefault();
      return;
    }

    // Email validation (optional but if filled, must be valid)
    if (email !== "" && !validateEmail(email)) {
      alert("Please enter a valid email address.");
      e.preventDefault();
      return;
    }

    // Address validation
    if (address.length < 5) {
      alert("Please enter a valid residential address.");
      e.preventDefault();
      return;
    }

    // Success message
    alert("Guardian information validated successfully. Submitting...");
  });
});

// Admin Login Form Validation

document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (!loginForm) return; // safety check

  loginForm.addEventListener("submit", function (e) {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Username validation
    if (username === "") {
      alert("Please enter your username.");
      e.preventDefault();
      return;
    }

    if (username.length < 3) {
      alert("Username must be at least 3 characters.");
      e.preventDefault();
      return;
    }

    // Password validation
    if (password === "") {
      alert("Please enter your password.");
      e.preventDefault();
      return;
    }

    if (password.length < 5) {
      alert("Password must be at least 5 characters.");
      e.preventDefault();
      return;
    }

    // Success
    alert("Logging in... Please wait.");
  });
});


// Email validation function
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
