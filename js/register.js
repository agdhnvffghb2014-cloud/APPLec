let regForm = document.querySelector("#register_form");
let regUsername = document.querySelector("#reg_username");
let regEmail = document.querySelector("#reg_email");
let regPassword = document.querySelector("#reg_password");

regForm.addEventListener("submit", function (e) {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify({
        username: regUsername.value,
        email: regEmail.value,
        password: regPassword.value
    }));

    setTimeout(() => {
        window.location = "login.html";
    }, 1000);
});