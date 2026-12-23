/*
A product page returns the following values as strings:*/
let price = "500";
let quantity = "3";
//Calculate the total price.
console.log(price*quantity);


//Problem 2 — UI Price + Tax
//The UI returns:
let price1 = 1000;
let tax = 200;
//Calculate the final price.
console.log(price1+tax);


/*Problem 3 — Understand + Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual + expected);//10020

/*Problem 4 — Understand - Coercion
//Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual - expected);//80

/*Problem 5 — UI Value and Assertion
A UI displays:
100
The automation code receives it as:
let actualPrice = "100";
let expectedPrice = 100;
Check the result of:
Modify the code so that the assertion gives:
true*/
let actualPrice = "100";
let expectedPrice = 100;
console.log(actualPrice == expectedPrice);//true
console.log(actualPrice === expectedPrice);//false

//Problem 6 — Fix the Assertion
//The following automation code is failing:

let actualPrice1 = "500";
let expectedPrice1 = 500;
console.log(Number(actualPrice1) === expectedPrice1);//true
console.log(actualPrice1 === String(expectedPrice1));//true




/*Problem 7 — Environment Variable
An automation framework reads the timeout from an environment variable:
let timeout = "30000";
Convert it into a number and print:
The value
Its data type
Expected Output:
30000
number*/

let timeout = "30000";
console.log(timeout);//30000
console.log(typeof timeout);//string

let strtonum =Number(timeout);
console.log(strtonum);
console.log(typeof strtonum);



/*Problem 8 — Order ID
An API returns:
let orderId = 12345;
Convert the order ID into a string and create:
ORDER-12345*/


let orderId = 12345;
console.log(orderId);
console.log(typeof orderId);
let numtostr = String(orderId)
console.log(numtostr);
console.log(typeof numtostr);
console.log("OREDERID-",numtostr);


/*Problem 9 — Boolean API Value
An API returns:
let status = "true";
Convert this value into an actual Boolean.
//Expected Output:
true
boolean*/

let  status = "true";
console.log(status);
console.log(typeof status);
let strtobool = Boolean(status);
console.log(strtobool);
console.log(typeof strtobool);



/*Problem 10 — Input Field Value
A Playwright test retrieves a quantity from an input field:
let quantity = "5";
The expected quantity is:
let expectedQuantity = 5;*/

let quantity4 = "5";
let expectedQuantity = 5;

console.log(Number(quantity4) === expectedQuantity);

/*Problem 11 — Calculate Cart Total
An e-commerce application provides:
let price = "799";
let quantity = "2";
let discount = "100";
Calculate:
(price × quantity) - discount
Expected Output:
1498 */

let price2 = "799";
let quantity2 = "2";
let discount = "100";
console.log((price2*quantity2)-discount);

