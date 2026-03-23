
// map()-transform data

let numbers=[1,2,3,4];
let doubled=numbers.map(function(numbers){
    return numbers*2;
});
console.log(doubled);

// filter()-selects data

let even= numbers.filter(function(numbers){
    return numbers%2===0;

});
console.log(even);

//Reduce()- combine values

let total=numbers.reduce(function(sum,numbers){
    return sum+numbers;
},0);
console.log(total);

// find- finds 1 item 

let result=numbers.find(function(numbers){
    return numbers>=2;

});
console.log(result);

// includes()- check ecistances

console.log(numbers.includes(3));
