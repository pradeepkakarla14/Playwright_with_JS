/*
 Part 1: Predict the Output
For each program:
- Predict the output.
- Identify whether an error occurs.
- Explain the reason for the output. 
*/

 //Q1.
var a = 10;
var a = 20;
console.log(a);

//output:
/*
predict output: 20
first a assigned value 10 and again a is declared and assigned 20, redeclaration 
using var , so final value a=20
*/

let a = 10;
a = 20;
console.log(a);

//output:
/*
predict output: 20
first a assigned let 10 and again update the existing variable to 20, reassigning 
a let , so final value a=20
*/

//Q3.
const a = 10;
a = 20;
console.log(a);
/*
type error: assignment to constant variable(we cannot reassign a new value to a const variable)
*/

//Q4.
console.log(a);
var a = 100;
/*
undefined(javascript moves the var declaration, the variable is initialized with undefined)
therefore, the first console.log(a) displays undefined.
*/

//Q5.
console.log(a);
let a = 100;

//reference error: cannot access 'a' before initialization.

//Q6.
var x = 10;
if (true) {
    var x = 20;
}
console.log(x);
/*
output:20
the condition true executes the if block.
inside the block, x is reassigned to 20.
var has function scope, not block scope.
*/

//Q7.
let x = 10;

if (true) {
    let x = 20;
    console.log(x);
}
console.log(x);

/*
output: 20
10 
First, the outer variable x is declared with value 10.
Inside the if block, another x is declared with value 20.
The first console.log(x) prints 20 because it accesses the inner variable.
After the block finishes, the inner variable is no longer accessible.
The second console.log(x) prints 10 because it accesses the outer variable.
*/

//Q8
const user = {
    name: "Priyanka"
};

user.name = "Neha";
console.log(user.name);

/*
output:neha
A constant object named user is created.
Initially, user.name is "Priyanka".
We update the object's property to "Neha".
JavaScript allows changing object properties declared with const.
Therefore, the output is Neha.
*/

//Q9. Identify the scope of each variable.
var a = 10;
let b = 20;
const c = 30;

function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}

/*
Final assignment answer
Global scope variables: a, b, c
Function scope variables: d
Block scope variables: e, f
*/
//Q10.
let a = 100;
function test() {
    let a = 200;
    console.log(a);
}
test();
console.log(a);

/*
output:
200
100
Variable shadowing happens when a variable declared in an inner scope has the same name as a variable in an outer scope.
In this example:
Outer variable: a = 100
Inner variable: a = 200
*/

//Q11.
function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a);
    console.log(b);
    console.log(c);
}
demo();

/*
output:
Statement Result
console.log(a) Prints 10
console.log(b) ReferenceError
console.log(c) ReferenceError 

var → Function scope.
let → Block scope.
const → Block scope.
*/

//Q12.
var x = 10;
function outer() {
    var y = 20;
    function inner() {
        var z = 30;
        console.log(x);
        console.log(y);
        console.log(z);
    }

    inner();
}

outer();

/*
10  - global scope
20  - outer function scope
30  - inner function scope
*/

//Q13.Identify and correct the error.

let a = 10;
let a = 20;

console.log(a);

//syntax error: identifier 'a' has already been declared

//Q14. Identify and correct the error.

/*const name;
name = "Priyanka";

console.log(name);
*/


//SyntaxError: Missing initializer in const declaration
//correct program:

const name = "Priyanka";

console.log(name);

//Q15. Identify and correct the error.

javascript
{
    const age = 30;
}

console.log(age);

/*
const age = 30;
{
  console.log(age);
}
*/
//Q16.Identify and correct the error.

var x = 10;

function test() {
    let x = 20;
    x = 30;
    console.log(x);
}

test();
console.log(x);
