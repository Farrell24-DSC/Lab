function validateForm() {
  const name = document.getElementById('name');
  const age = document.getElementById('age');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const message = document.getElementById('message');
  const msg = document.getElementById('form-message');

  let valid = true;
  msg.style.color = "red";
  msg.textContent = "";

  // Reset error styles
  [name, age, email, phone, message].forEach(el => el.classList.remove('error'));

  if (!name.value.trim() || name.value.trim().length < 3) {
    name.classList.add('error');
    msg.textContent = "Full name is required and must be at least 3 characters.";
    valid = false;
  } else if (isNaN(age.value) || age.value < 10 || age.value > 120) {
    age.classList.add('error');
    msg.textContent = "Please enter a valid age between 10 and 120.";
    valid = false;
  } else if (!email.value.includes('@') || !email.value.includes('.')) {
    email.classList.add('error');
    msg.textContent = "Please enter a valid email address.";
    valid = false;
  } else if (isNaN(phone.value) || phone.value.trim().length < 8) {
    phone.classList.add('error');
    msg.textContent = "Phone number must be numeric and at least 8 digits.";
    valid = false;
  } else if (message.value.trim().length < 10) {
    message.classList.add('error');
    msg.textContent = "Please write at least 10 characters of feedback.";
    valid = false;
  }

  if (valid) {
    msg.textContent = "Feedback submitted successfully!";
    msg.style.color = "green";
    document.getElementById('form').reset();
  }

  return false;
}
