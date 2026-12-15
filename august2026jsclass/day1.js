//3 ways of returning an output in js

//1. alert()

// alert('hello world')

//2. prompt()

// let myPrompt = prompt();

// console.log(myPrompt);



//console()

console.log('hello world');

//Variables---are containers for storing information

// = --to assign a value to a variable.

//Naming of variables

//Hungarian case
//pascal case .eg $username
//snake case e.g user_name
//kebab case
//camel case naming e.g let newDay, isAlive, canCalculate, isBioData, 

//Variable declaration
//1. Using the let keyword---it means the variable can be redeclared and reassign..


let userName;

console.log(userName);
userName = 'kiki';
console.log(userName);


userName = 'idris';
console.log(userName);


//2. Using the const keyword---the variable cannot be redeclared neither can it be reassiged.
const gameScore = 0;
console.log(gameScore);

//3. Using the var keyword--


//DATA TYPES---
//we have 2 categories

//A. Primitive data types--immutable

//1. String-- are characters or digit that are wrapped in quote(single or double) or backtick(template literal)


let firstName = 'John';
let lastName = 'Doe';
let userAge = 20;//number
let hisAddress = '123 main street, ipaja, lagos.';
let liveStatus = false;

console.log(firstName, userAge, liveStatus);

//concatenation

let num1 = 2;
let num2 = '2';
let num3 = 2;
console.log(num1 + num2);
console.log(num1 + num3 + num2);
console.log(num1 + num2 + num3);


let userDetails = 'my name is ' + firstName + ' ' + lastName + ',' + 'I am ' + userAge + ' ' + 'years old. ' + 'I live at ' + hisAddress;

console.log(userDetails);

//Template Literal

//To use a variable in a template literal, always make use of an identifier
//${}

userDetails = `my name is ${firstName} ${lastName}, i'm ${userAge} years old. I live at ${hisAddress}.`;
console.log(userDetails);

let sentence = "we'd be able to attend the party tomorrow.";

console.log(sentence);


//2. Number-- are float, int, even, odd

let digitOne = 20;
let digitTwo = '20';
let digitThree = false;

console.log(typeof digitOne);
console.log(typeof digitTwo);



console.log(digitOne + digitThree);
console.log(digitOne + digitThree + true);
console.log(digitOne + false + true);



//3. Boolean -- true or false

console.log(typeof true);



//4. Undefined

let myCar;
console.log(myCar);

console.log(typeof myCar);


//5.null--

myCar = null;

console.log(myCar);






