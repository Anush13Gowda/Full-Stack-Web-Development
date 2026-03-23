
// objects - stored data in key-value pairs 

let student={
    name:'Anush G',
    age:21,
    course:'AI&DS',

};
console.log(student);
console.log(student.name);
console.log(student['age']);

// modify object

student.age=24; // replace
student.city='banglore' // new key-value
console.log(student);

// looping

for (let key in student){
    console.log(key,':',student);
    
}