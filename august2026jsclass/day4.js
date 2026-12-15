//OPERATORS

//1. ARITHEMTETIC OPERATORS-- 

//Addition operator ---+


let num1 = 10;

let num2 = 20;

let num3 = '10';

let sum = num1 + num2;

console.log(sum);


sum = num1 + num3;

console.log(sum);


sum = num1 + Number(num3);

console.log(sum); //20


sum = num1.toFixed() + num2;
console.log(sum); //30

//subtraction operator -- -

sum = num3 - 5;
console.log(sum); //5 -string


sum = num2.toString() - num3;
console.log(sum); //10 - number

//multiplcation-- *

sum = num1 * num3;
console.log(sum);

//division -- /

sum = num2 / 2;

console.log(sum);

sum = num3 /2;

console.log(sum);

//exponentail --- **

sum = num2 ** 4;

console.log(sum);


//modulus -- %

sum = num1 % 2;

console.log(sum);



//2. ADDITION AND SUBTRACTION ASSIGNMENT OPERATOR

console.log(sum);


sum = sum + 10;

console.log(sum);

sum = sum + num2;

console.log(sum);


//use +=

sum += sum;

console.log(sum);


sum += 10;
console.log(sum);

sum -= '10';
console.log(sum);

sum += '50';
console.log(sum);




//3. POST AND PRE INCREMENT/DECREMENT i.e ++, --

let a = 0;
console.log(a);

let b = a++;
console.log(b);
console.log(a);

let count = 1;

let newCount = count++; //post increment  1 + count
console.log(newCount); //1


console.log(count);

let updatedCount = ++newCount; //pre 
console.log(updatedCount);


let myCount = updatedCount++;
console.log(myCount);

let deprecetedCount = newCount--;
console.log(deprecetedCount);

console.log(newCount);

let myLastestCount = --newCount;
console.log(myLastestCount);




sum += sum++;
console.log(sum);


let digit1 = 20;
let digit2 = '30';

let digit3 = '10';

digit1 += Number(digit2++);

console.log(digit1); //


digit2 += digit1.toString();
console.log(digit2); //





//4. COMPARISON OPERATORS--i.e >,<=, >=, !, !=, !==, ==, ===

let myNum1 = 20;
let myNum2 = '20';
let myNum3 = 30;
let myNum4 = true;

console.log(myNum1 > myNum2);//false

console.log(myNum1 >= myNum2); //true

console.log(myNum1 == myNum2);

console.log(myNum1 === myNum2);

console.log(!myNum1);

console.log(!true);

console.log(myNum1 != myNum2);


console.log(myNum1 !== myNum2);

console.log(!10);

console.log(true > false <= true);

console.log(-1 > false >= true < false);


//5. LOGICAL OPERATORS they;re and(&&), or(||)

console.log(true && false); //false

console.log(false && true); //false

console.log(false && false); //false

console.log(true && true); //true


console.log(true || false); //true

console.log(false || false); //false

console.log(false || true); //true


console.log(true || true); //true


console.log(true || false || true > 1 && false <= 1 || false && true);


console.log(false  && false || true < 9 > 0 && !true && !false || true && false);

             //false         ||     true        &&     false       ||  false

             //false || false || false




    console.log(true > [] || {} < 1 != 0 && true || false);
    
    console.log(-1 <= 1 && 50.2 > '50.2' || false && false && false || true >= 1);
    




//6. TERNARY OPERATORS-- ?

    let userAge = 18;

    let isOldEnough;

    isOldEnough = userAge <= 17 ? "Yes you are old enough to vote" : "No, wait till you are 18.";


    console.log(isOldEnough);
    

    if(userAge <= 18){
        console.log('yes you can vote');
        
    }
    else{
        console.log('wait till you are 18');
        
    }


//7. CONDITIONAL STATEMENT--If(condition), else if() and else

    let userName = 'Ethicdev';
    let password = '123456789';

    if(!userName || password != 1234567890){
        console.log('access granted');
        
    }
    else{
        console.log('access denied');
        
    }


    let color  = 'green'

    if(!color) {
        console.log('i am green')
    }
    else if(color = 'Green'){
        console.log('i am Green');
        
    }
    else{
        console.log(`i don't know what i am.`);
        
    }

    
    let inp1 = 10;

    let inp2 = '10';

    if(inp1 <= inp2){

        if(inp2 == 10){
            console.log('i am good 10');
            
        }
        else{
            console.log('i am opposite');
            
        }
    }
    else{
        console.log('i am lost at this point');
        
    }

//8. SPREAD OPERATORn--- ...


let userObj = {
    firstname: 'Tijani',
    lastname: 'Babaginda',
    gender: 'male',
    age: 20,
};
console.log(userObj);


userObj.age = 30;
userObj.firstname = 'Tosin';
userObj.lastname = 'oladayo';

let newObj = {...userObj};

console.log(newObj);


let { firstname, lastname, gender, age} = newObj;
console.log(firstname);
 

//ASSIGNMENT

//1. Write a program on University Admission Checker
//Create these variables:
// let applicantName = "Sarah";
// let jambScore = 245;
// let hasOLevel = true;
// let age = 17;
// let chosenCourse = "Computer Science";

//Admission requirements:
//The applicant must have an O’Level result.
//The applicant must be at least 16 years old.
//The general minimum JAMB score is 180.
//Computer Science requires at least 220.
//Medicine requires at least 280.
//Law requires at least 250.
//Other courses require at least 180.

//Your program should display one of these results:

"Admission granted"
"Admission denied: JAMB score is too low"
"Admission denied: Applicant is below 16"
"Admission denied: O'Level result is required"

console.log('--------------------------------------------/n');

let applicantName = 'Femi';
let jambScore = 280;
let hasOLevel = true;
let studentAge = 16;
let chosenCourse;

if(studentAge <= 16 && hasOLevel == true){

    let medMiniSCore = 150;

    let lawMiniScore = 105;

    if(jambScore <= medMiniSCore){                   //nested
       console.log(`admission granted : ${applicantName} for med`);  
        
    }
    else if(jambScore <= 250){
         console.log(`admission granted : ${applicantName} for law`);
        
    }

    else{
        console.log('addmission denied');
        
    }
    
}


else{
    console.log(`Application denied:`);
    
}



//2.MOVIE TICKET PRICE CALCULATOR

//Create these variables:
//let customerAge = 16;
//let showTime = "evening";
//let isStudent = true;

//The standard ticket price is ₦5,000.

//Apply the following rules:
//Children below 12 receive a 50% discount.
//Students receive a 20% discount.
//Senior citizens aged 60 and above receive a 40% discount.
//Evening shows have an additional charge of ₦1,000.
//Morning shows have a discount of ₦500.
//Afternoon shows use the standard price.

//Display the customer’s age, show time, discount, additional charge, and final ticket price.aug

let customerAge = 16;
let showTime = 'Evening';
let isStudent = true;
let price = 5000;
let childrenAge = 12;


let discount;

// if(customerAge <= 12){
//     discount = 0.4 * price;
//     console.log(discount);
    
// }

showTime = 'Morning';

if(childrenAge >= 12 && showTime){
    console.log(showTime)
    
    discount  = (0.5 * price) - 500;
    console.log(discount);
    
}else{
    console.log(price);
    
}

// else{
//     console.log('No discount');
    
// }