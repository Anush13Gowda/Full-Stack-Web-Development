// Array declaration
let fruits = ["apple", "banana", "Mango"];
console.log("fruits are", fruits);

// push
fruits.push("Mango");
console.log(fruits);

// pop
fruits.pop();   // removes last element
console.log(fruits);

// unshift - add at the beginning
fruits.unshift("grapes");
console.log(fruits);

// shift - remove from beginning
fruits.shift();
console.log(fruits);

// loop
for (let fruit of fruits) {
    console.log(fruit);
}

// ACCESSING
console.log(fruits[1]);

// using for...of (modern way)
for (let fruit of fruits) {
    console.log(fruit);
}

// splice method
fruits.splice(1, 0, "orange");
console.log(fruits);

fruits.splice(2, 1);
console.log(fruits);

fruits.splice(1, 1, "papaya");
console.log(fruits);

// insert multiple elements
let num = [1, 2, 5, 6];
num.splice(2, 0, 3, 4);
console.log(num);

/*
splice() modifies original array
slice() does NOT modify original array
*/
