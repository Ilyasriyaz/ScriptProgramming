
//instanceof
let count = 0;
console.log(count);
++count;

console.log(count);
count++;


//typeof
console.log(typeof count);
console.log(typeof "hello");
console.log(typeof true)


//delete
let person = {name: "Ilyas", age: 25};
console.log("Before delete", person);
delete person.age
console.log("after delete", person)