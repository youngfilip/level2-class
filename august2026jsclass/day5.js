
//Functions------are scope of block of code that  performs a specific task.



//Types of functions

//1. Named or regular function---by using the function keyword

//To write this function, the syntax must be used:
//function keyword, function name, (), and {}


function updateName(){   //anonymous 
    let name = 'Seun';

    console.log(name);
    
};

updateName(); //invoke

//2. Arrow function---is a shorthand or concise way of writing a function.

//syntax: (), fat arrow =>, {}


const getMyStatus = ()=>{
    let status = true;

    if(status){
        console.log('alive');
        
    }
    else{
        console.log('late');
        
    }
};

getMyStatus();


//3. callback function

//setInterval()

const myInterval = setInterval(()=>{
    console.log('hello world');
    
},5000);


clearInterval(myInterval)


//setTimeOut()

const myTimeOut = setTimeout(()=>{
    console.log('i am here');
    
}, 9000);

clearTimeout(myTimeOut)



//Scope--is the behaviour of a variable based on where it decleared.

//two types of scope

//global scope -- these are variables decleared outside a function block. It is be assessed at any part of our code.

//local scope.-- these are variables decleared inside a function bloack and they are limited within that function block.

let userName = 'Demi';  //global scope


function getUserName(){
    console.log(userName); //demi

    userName = 'Tayo';

    let userAge = 10; //local scope
    console.log(userAge);

    userAge = 20;

    console.log(userAge);
    
    
    
};

getUserName();







console.log(userName); //Tayo


//Argument and parameter.

//paramters are variables associated with a function.

//argument are values that can be sent to parameter..

let values;

function getNumbers(num){
    // console.log(num);

    values = num;
    
}


getNumbers(1);
getNumbers(2)
getNumbers('3')


console.log(values);



function getSum(num1, num2){
    let sum;
    console.log(num1, num2);

    sum = num1 + num2;
    console.log(sum);

    sum += values;
    console.log(sum);
    
    
    
};

getSum(10, 20)






