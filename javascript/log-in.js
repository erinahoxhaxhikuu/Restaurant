let password = document.getElementById("password");
let showPassword = document.getElementById("showPassword");

showPassword.addEventListener("click", function () {
  if (password.type === "password") {
    password.type = "text";
    showPassword.textContent = "Hide Password";
  } else {
    password.type = "password";
    showPassword.textContent = "Show Password";
  }
});
