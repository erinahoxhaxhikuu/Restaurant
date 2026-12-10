function togglePassword(id, icon) {
        let input = document.getElementById(id);

        input.type = input.type === "password" ? "text" : "password";

        icon.classList.toggle("fa-eye");
        icon.classList.toggle("fa-eye-slash");
    }