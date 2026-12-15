let myDisplay = document.getElementById("screen1")
let myDisplay2 = document.getElementById("screen2")

function numberDisplay (number) {
    myDisplay2.value += number;
}


function clean() {
    myDisplay2.value = "";
}

function clearButton() {
    myDisplay.value = "";
    myDisplay2.value = "";
}

function backSpace() {
    myDisplay2.value = myDisplay2.value.slice(0, -1);
}




function decimal() {
    if(!myDisplay2.value.includes(".")){
        myDisplay2.value += '.';
    }
}

let firstNumber = 0;
let myOperators = "";

function operators (selectOperators) {
    firstNumber = Number(myDisplay2.value)
    myOperators = selectOperators

    myDisplay.value = `${firstNumber} ${myOperators}`;
    myDisplay2.value = "";
}
    

function equals(calculate) {
    let secondNumber = Number(myDisplay2.value)
    let result;
     if (myOperators === "+"){
        result = firstNumber + secondNumber;
    }else if(myOperators === "-"){
        result = firstNumber - secondNumber;
    }else if(myOperators === "÷"){
        result = firstNumber / secondNumber;
    }else if(myOperators === "*"){
        result = firstNumber * secondNumber;
    }else if(myOperators === "%"){
        result = Number(firstNumber) / 100;
    }else if(myOperators === "✓"){
        result = Math.sqrt(Number(firstNumber))
    }else if(myOperators === 1/x){
        result = 1 / Number(firstNumber)
    }
    myDisplay2.value = result
}

   

