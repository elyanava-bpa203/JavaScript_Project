document.addEventListener("DOMContentLoaded", () => {
    let users=JSON.parse(localStorage.getItem("users"));

let userBtn=document.querySelector(".username");
let registerBtn=document.querySelector(".register");
let loginBtn=document.querySelector(".login");
let logoutBtn=document.querySelector(".logout");

let isLoginUser=users.find((user) =>user.isLogined== true);

function UpdateStatus() {
    if(isLoginUser && isLoginUser.isLogined) {
        userBtn.textContent= isLoginUser.username;
        registerBtn.classList.add("d-none");
        loginBtn.classList.add("d-none");
        logoutBtn.classList.remove("d-none")
    }
    else{
        registerBtn.classList.remove("d-none")
       loginBtn.classList.remove("d-none") 
         logoutBtn.classList.add("d-none")
    }
}

UpdateStatus();
});