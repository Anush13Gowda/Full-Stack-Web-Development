const status = document.getElementById("status");
const button = document.getElementById("copyBtn");

// simulate retrieving data
setTimeout(() => {

    status.textContent = "Data loaded! You can copy now.";
    button.disabled = false;

}, 3000);

// button action
button.addEventListener("click", () => {

    alert("Data copied successfully!");

});