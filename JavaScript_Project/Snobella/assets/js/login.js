document.addEventListener("DOMContentLoaded", () => {
    let users=JSON.parse(localStorage.getItem("users"));
    let form=document.querySelector("form");
    let username=document.querySelector("#username");
    let password= document.querySelector("password");

    form.addEventListener("submit", Login);
    function Login(e) {
        e.preventDefault();
        
        let exitUsers=users.find(
            (user) => 
            (user.username=username.value && user.password ==password.value)
        );

        if(exitUser) {
            exitUser.isLogined= true;
            localStorage.setItem ("users", JSON.stringfy (users));
            
        }
    }
})