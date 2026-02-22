let loginForm = document.querySelector("#login_form");
let username = document.querySelector("#username");
let password = document.querySelector("#password");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let getUser = localStorage.getItem("user");

    if (getUser) {
        let userData = JSON.parse(getUser);
        if (username.value === userData.username && password.value === userData.password) {
            setTimeout(() => {
                window.location = "index.html";
            }, 1000);
        } else {
            alert("Username or Password is wrong!");
        }
    } else {
        alert("Please Register First!");
    }
});