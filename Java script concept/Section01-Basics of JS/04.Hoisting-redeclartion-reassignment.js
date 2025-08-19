/**
 * Why Use or avoid var?
 * var is considered less safe than let const due to its function scope and re-declaration ability.
 */

// Redeclaration and Re-assigning
var data; // declaration 
data = "info1"; // assigning
var data; // Redeclaration
data = "info2"; // reassigning
console.log(data);

let a; // declaration
//let a; // redeclaration
a = 12; // assigning
a = 98; //reassigning
console.log(a);

const PI = 3.14;
// const PI = 3.14;

//Hoisting
console.log(name1);// undefined 
var name1;
console.log(name1);

let name2 = "Alan";
console.log(name2);

const PI1 = 3.14;

//Function scope and block scope
/**
 * function scope:
 * Syntax:
 * function function_name(){
 *      statement;
 * }
 * function_name();-->function call
 * 
 * Block scope:
 * function function_name(){
 *      if(condition){
 *          statement;-->block scope
 *      }
 * }
 */

//Hoisting with function
greet();
function greet(){
    console.log("Hello");
}

// Hoisting with function expressions
//sayHello();//Uncaught TypeError: sayHello
var sayHello = function(){
    console.log("Function expression");
}
sayHello();

//Real-Time Example for hoisting
function processData() {
    if(true){
        console.log(data);
        var data = "Data loaded";
        console.log(data);
    }
}
processData();

//Re-declaration with function scope
function test(){
    var data1 = 25;
    var data2 = 35;//Allowed
    console.log(data1);// 35
}
test();

//Re-declaration in Different scope
let num1 = 10;
{
    let num1 = 20;
    console.log(num1);//20
}
console.log(num1);//10

//Re-assigning in array using const
const arr = [1,2,3];
arr[0] =  10;
console.log(arr);//[10,2,3]

//Reassigning properties in const Objects
const obj = {name:"Adam", age:23};
obj.age = 30;
console.log(obj);

//Reassigning in loops
let sum = 0;
for(i = 0; i<=5; i++){
    sum+=i;//reassign sum in each iteration
}
console.log(sum);