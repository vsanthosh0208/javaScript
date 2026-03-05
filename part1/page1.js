let a = 10
console.log(a)
//reassign the a value
a=11
console.log(a)
//let a = 12(we can not redeclare the 'a' value in let keyword it throws an error)

var b = 20
console.log(b)
b=21
console.log(b)
var b = 30
console.log(b)
//we can reassign and redeclare the 'b' in var keyword

const c = 40
console.log(c)
//we can't reassign and redeclaration is impossible in 'const' key word

//hoisting:printing output without declaring any variable

console.log(a)
//var a = 10  output:undefined

//internal process

//var a
console.log(a)//output:undefined
a = 10;
console.log(a)//output:10

console.log(a)
//let a = 10; // reference error : cannot access 'a' before intialization
//now a is Temporal dead Zone(TDZ)

//let a 
console.log(a)
a=10 //output:undefined