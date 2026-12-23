let e1 = "100"+900+true;
console.log(e1);
console.log(typeof e1);


let e2 = 100+"90"+true;
console.log(e2);
console.log(typeof e2);

let e3= 100+true+"200"
console.log(e3);
console.log(typeof e3);



let e4 = "hello"-100;
console.log(e4);
console.log(typeof e4);

let e5= "200"-100;
console.log(e5);
console.log(typeof e5);

let e6= "1000"-true-90
console.log(e6);
console.log(typeof e6);

let e7=90+"200"-true;
console.log(e7);
console.log(typeof e7);

let e8=90+"200"+false;
console.log(e8);
console.log(typeof e8);

let e9="hello"*90;
console.log(e9);
console.log(typeof e9);


let e10 = 200*90*"20"*true
console.log(e10);
console.log(typeof e10);


let s1=1234;
console.log(s1);
let numtostring=String(s1)
console.log(numtostring+200);
console.log(typeof numtostring);

let s2=1234;
console.log(s2);
let stringtoNum=Number(s1)
console.log(stringtoNum+200);
console.log(typeof stringtoNum);


let bill = "total bill amount 6000"
let arr = bill.split(" ")
let data = arr[3]
console.log(data);

if(data<10000){

    console.log("it is valid")
}else{
    console.log("it is not valid")
}

let age=40;

//ternary operator
(age>=18)?console.log("Adult\nValid age\nValid age"):console.log("Minor");

let actual = "100";
let expected = 20;
console.log(actual - expected);//80

let actualPrice = "100";
let expectedPrice = 100;
//Check the result of:
console.log(actualPrice == expectedPrice);
console.log(actualPrice === expectedPrice);

let actualPrice1 = "500";
let expectedPrice2 = 500;


let timeout = "30000";
console.log(timeout);//30000
console.log(typeof timeout);//string

let strtonum =Number(timeout);
console.log(strtonum);
console.log(typeof strtonum);


let orderId = 12345;
console.log(orderId);
console.log(typeof orderId);
let numtostr = String(orderId)
console.log(numtostr);
console.log(typeof numtostr);
console.log("OREDERID-",numtostr);


let  status = "true";
console.log(status);
console.log(typeof status);
let strtobool = Boolean(status);
console.log(strtobool);
console.log(typeof strtobool);


let price = "799";
let quantity = "2";
let discount = "100";
console.log((price*quantity)-discount);














