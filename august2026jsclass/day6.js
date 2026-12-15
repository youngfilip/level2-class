

let num1 = 10;

let num2 = 5;

let color = null;



if(num1 > num2){

    if(color == 'red'){     //nested if
        console.log('red');
        
    }

    else{
        console.log('not red');
        
    }
}
else{
    console.log('invalid');
    
}

let userEmail = 'testdev@gmail.com';  //TESTDEV@GMAIL.COM

let userPassword = 123456789;

if(userEmail.includes('dev')  || !userPassword ){
    console.log('login successful');
    
}
else{
    console.log('invalid details');
    
};














//TASK 1
//Delivery Fee Calculator
//Create an anonymous function that accepts a customer’s location and order amount.

//Delivery fees:-
//"Ibadan": ₦1,500
//"Lagos": ₦2,500
//"Abuja": ₦3,000
//Other locations: Delivery unavailable

//If the order amount is ₦50,000 or above, delivery is free.

//log the order amount, delivery fee, and total amount payable.


const deliveryCalculator = (location, orderAmount)=>{
    let deliveryFee;

    if(location === 'ibadan'){
        deliveryFee = 1500;
    }
    else if(location === 'Lagos'){
        deliveryFee = 2500;
    }
    else if(location === 'abuja'){
        deliveryFee = 3000
    }
    else{
        console.log('delivery is unavailable');
        
    };

    if(orderAmount >= 50000){
        console.log('Enjoy free delivery');
        return;
    };


    let totalAmount = orderAmount + deliveryFee;

    console.log(`${totalAmount}`);
    
    console.log(`Your total pay for this delivery is ${totalAmount}`);
    
    
    
}

// deliveryCalculator('Lagos', 50000);

deliveryCalculator('ibadan', 50000)

deliveryCalculator('abuja', 20000)

//TASK 2
//Loan Eligibility Checker
//Create an anonymous function that accepts:-

//Applicant’s name
//Monthly income
//Employment status
//Existing debt

//The applicant qualifies if:-
//Monthly income is at least ₦100,000.
//Employment status is "employed" or "not employed".
//Existing debt is not more than ₦50,000.
//Explain why an applicant does not qualify.

function checkLoanEligibility(applicantName, monthlyIncome, employmentStatus, exisitingDebt){

    if(monthlyIncome <= 100000){
        console.log('Monthly income lesser than 100,000');
        
    }
    else if(employmentStatus === 'unemployed'){
        console.log(`${applicantName} is unemployed`);
    }
    else if(exisitingDebt > 50000){
        console.log('Your existing debt is greater than 50,000, kindly up for a new loan.');
        
    }
    else{
        console.log(`${applicantName} qualified for a loan.`);
        
    }
};

checkLoanEligibility('Dami', 1000000, 'employed', 40000)