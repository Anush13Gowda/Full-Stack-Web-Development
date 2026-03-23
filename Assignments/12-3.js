console.log("JS working");
document.getElementById("signupForm").addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();

let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");
let successMessage = document.getElementById("successMessage");

nameError.textContent = "";
emailError.textContent = "";
passwordError.textContent = "";
successMessage.textContent = "";

let valid = true;

// Name validation
if(name === ""){
nameError.textContent = "Name is required";
valid = false;
}

// Email validation
let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){
emailError.textContent = "Enter a valid email";
valid = false;
}

// Password validation
let passwordPattern = /^(?=.*[A-Z])(?=.*[0-9]).{6,}$/;

if(!password.match(passwordPattern)){
passwordError.textContent =
"Password must contain 1 uppercase letter, 1 number, and at least 6 characters";
valid = false;
}

// Success message
if(valid){
successMessage.textContent = "Signup successful!";
}

});