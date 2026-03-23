document.getElementById("myForm").addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let passError = document.getElementById("passError");
let successMsg = document.getElementById("successMsg");

nameError.textContent = "";
emailError.textContent = "";
passError.textContent = "";
successMsg.textContent = "";

let valid = true;

if(name === ""){
nameError.textContent = "Name is required";
valid = false;
}

if(!email.includes("@")){
emailError.textContent = "Enter valid email";
valid = false;
}

if(password.length < 6){
passError.textContent = "Password must be at least 6 characters";
valid = false;
}

if(valid){
successMsg.textContent = "Form submitted successfully!";
}

});