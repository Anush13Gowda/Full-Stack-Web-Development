let heading = document.getElementById('title');
console.log(heading);

let paragraph = document.getElementsByClassName('desc')[0];
console.log(paragraph);

// no need to declare heading again
let para = document.querySelector(".desc");

heading.textContent = "DOM is powerful";
para.innerHTML = "<b>This is updated text</b>";

// changing styles
heading.style.color = "blue";
heading.style.backgroundColor = "black";
heading.style.fontSize = "30px";
