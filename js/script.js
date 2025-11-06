// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
// ketika hamburger menu di klik
document.querySelector('#hamburger-menu').onclick = () => {
  navbarNav.classList.toggle('active');
};

// Klik di luar elemen
const hm = document.querySelector('#hamburger-menu');
const sb = document.querySelector('#search-button');
const sc = document.querySelector('#shopping-cart-button');

document.addEventListener('click', function (e) {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }

  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove('active');
  }

  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove('active');
  }
});


document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Validation flags
    let valid = true;
    let errors = [];

    // Get the values from the form
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const inquiry = document.getElementById("inquiry").value;

    
    if (firstName === "") {
      errors.push("First name is required.");
      valid = false;
    }

    
    if (lastName === "") {
      errors.push("Last name is required.");
      valid = false;
    }

    
    if (email === "" || !email.includes("@") || !email.includes(".")) {
      errors.push("Enter a valid email address.");
      valid = false;
    }

    
    if (phone === "" || !isNumeric(phone) || phone.length < 10) {
      errors.push("Enter a valid phone number with at least 10 digits.");
      valid = false;
    }

    
    if (inquiry === "") {
      errors.push("Please select the nature of your inquiry.");
      valid = false;
    }

    
    if (valid) {
      alert("Form submitted successfully!");
    } else {
      alert(errors.join("\n"));
    }
  });

  // Helper function to check if a string is numeric
  function isNumeric(str) {
    return !isNaN(str) && !isNaN(parseFloat(str));
  }
});