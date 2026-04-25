let movies=["kgf","devara","toxic"];
console.log(movies.sort().reverse());
console.log(movies.indexOf("RRR"))
console.log(movies.includes("RRR"));
console.log(movies);
movies.push("RRR");
movies.unshift("salaar");
movies.pop();
movies.shift();
console.log(movies);



//using constructor
const cgpa=[9.4,7.0,8.1,8.5];
console.log(cgpa);
console.log(cgpa[2]);

let numbers = [1, 2, 3, 4, 5, 6];
console.log(numbers);
//splice [start, declaration]

numbers.splice(1,3);
console.log(numbers);


let number = [1,2,3,4,5,5,6];;

//slice 
let res = number.slice(-1);
console.log(res);
console.log(number);

//sorting
let n = [23,45,56,44]
n.sort((a,b)=>a-b)
console.log(n)


let num = [1,2,3]
let squared = num.map(num => num*num)
console.log(squared   )