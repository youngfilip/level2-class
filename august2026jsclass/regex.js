//REGEX(REGULAR EXPRESSION) IS A METHOD IN JS TO TEST FOR STRING IN A USERS VALIDATION FORM.

let userName = 'Ben';
console.log(userName);


userName = /^Ben$/;
console.log(userName);

let greet = "hello";

console.log(RegExp(greet));


//SOME COMMON SYNTAX TO NOTE IN REGEX
// []-- E.G [0-9] -- range of characters

// \d-- [0-9] or [\d] -- checks range of characrers for digit

// {2, 3}-- search number of occurences

/*
    ?=[0-9Aa-Zz%$._-] -- checks for at least one of the item exist

*/

let phonenumberInput = document.getElementById("phone");
let email = document.getElementById("email");
let password = document.getElementById("password")

// let phoneReg = /^\+234[0-9]{10}$/

let phoneReg = /^\+234\d{10}$/;

let emailReg = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

let passwordReg = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/

function checkReg(){
   
    if(phoneReg.test(phonenumberInput.value) && emailReg.test(email.value) && passwordReg.test(password.value)){
        alert("valid");

        // window.location.href = 'https://facebook.com'
        window.location.href = './calculator.html'
    }
    else{
        alert("invalid details")
    }
    
}