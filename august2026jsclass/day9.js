let btn = document.getElementById('btn');

let button = false;
console.log(button);


function updateBtn(){
    if(button){
        console.log(button);
        
        btn.innerHTML = 'Student'
    }
    else{
        btn.innerHTML = 'Non-student'
    };


    button = !button;

    console.log(button);
    
}

function getValues(){
    let myInp = document.getElementById('inp').value;
    let myDisplayVal = document.getElementById('text');

   myDisplayVal.innerHTML = myInp;
    


}

let total = 0;
function canCalculate(){
    let firstVal = document.getElementById('inp1').value;
    let operators = document.getElementById('operators').value;
    let secondVal = document.getElementById('inp2').value;
    let answers = document.getElementById('answers');
    let Total = document.getElementById('total');
    let result;

    document.getElementById('inp1').value = '';
    document.getElementById('inp2').value = ''

    if(operators === '+'){
        result = Number(firstVal) + Number(secondVal);
        answers.value = result;
    }
    else if(operators === '-'){
        result = firstVal - secondVal;
        answers.value = result;
    }
    else if(operators === '/'){
        result = firstVal / secondVal;
        answers.value = result;
    }
    else if(operators === 'x'){
        result = firstVal * secondVal;
        answers.value = result;
    }
    else{
    answers.value ='invalid operators'
    }

    total = total + result;
    Total.textContent = `Total: ${total}`;
};

