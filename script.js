function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  // Password must contain:
  // at least 1 letter, 1 number, and 1 special character
  const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).+$/;

  if (email === "" || password === "") {
    error.textContent = "All fields are required";
    return;
  }

  if (!passwordPattern.test(password)) {
    error.textContent =
      "Password must include letters, numbers, and special characters";
    return;
  }

  // If login is successful
  window.location.href = "home.html";
}
