
const form = document.getElementById('registerForm');

['firstName', 'lastName', 'username'].forEach(id => {
  document.getElementById(id).addEventListener('input', function() {
    this.value = this.value.replace(/[^a-zA-Z]/g, '');
  });
});

document.getElementById('phone').addEventListener('input', function() {
  this.value = this.value.replace(/[^0-9]/g, '');
});

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const username = document.getElementById('username').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  // Patterns
  const lettersOnly = /^[A-Za-z]+$/;
  const numbersOnly = /^[0-9]+$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!lettersOnly.test(firstName)) {
    alert('First Name must contain letters only.');
    return;
  }
  if (!lettersOnly.test(lastName)) {
    alert('Last Name must contain letters only.');
    return;
  }
  if (!lettersOnly.test(username)) {
    alert('Username must contain letters only.');
    return;
  }
  if (!numbersOnly.test(phone)) {
    alert('Phone Number must contain numbers only.');
    return;
  }
  if (!emailPattern.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }
  if (password.length < 6) {
    alert('Password must be at least 6 characters.');
    return;
  }
  if (password !== confirmPassword) {
    alert('Passwords do not match.');
    return;
  }

  alert('Registration successful!');
  form.reset();
});
