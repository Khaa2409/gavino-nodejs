const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

if (togglePassword && password) {

    togglePassword.addEventListener("click", () => {

        if (password.type === "password") {

            password.type = "text";
            togglePassword.textContent = "Sembunyikan";

        } else {

            password.type = "password";
            togglePassword.textContent = "Lihat";

        }

    });

}