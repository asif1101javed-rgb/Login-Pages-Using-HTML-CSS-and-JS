var email = document.getElementById("email");
var password = document.getElementById("password");
var submitbtn = document.getElementById("submitbtn");

email.addEventListener("keypress" , function(){
    console.log(email.value)
})

function Submit() {
    submitbtn.disabled=true
    console.log(email.value)
    if (email.value == "") {
        Toastify({
            text: "Enter Email Address",
            duration: 3000,
            gravity: "top",
            position: "center",
            style: {
                background: "linear-gradient(to right, #0000ff, #96c93d)",
            },
        }).showToast();
    }
    else if (password.value == "") {
        Toastify({
            text: "Enter Password",
            gravity: "top",
            position: "center",
        }).showToast()
    }
    else{
        Toastify({
            text: "Login Successful",
            gravity: "top",
            position: "center",
        }).showToast()
    }

    setTimeout(function(){
        submitbtn.disabled=false
    },3000)
}