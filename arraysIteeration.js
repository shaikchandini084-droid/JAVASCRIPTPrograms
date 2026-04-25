//for each iteration
let fruits = ["banana","cherry", "mango"]
fruits.forEach(fruits => (console.log(fruits)))

//
//map function
let num = [1,2,3]
let squared  = num.map(num => num*num)
console.log(squared)
 

//filter
let numb = [1,2,3,4,5]
let Evennumbers = numb.filter(num => num % 2 === 0)
console.log(Evennumbers)


//reduce
let n1 =[1,2,3,4,5];
let total=n1.reduce((num,sum)=>sum+num,0)
console.log(total)

//concate
let a =[1,2,3]
let b = [4,5,6]
let c = b.concat(a);
console.log(c);

//join
let movie = ["devara","kgf","avatar"]
let z = movie.join(" - ");
console.log(z);

//distructing
let fruit=["banana","mango","grapes"];
let[p,q,r] = fruit;
console.log(p);
console.log(q);
console.log(r);