//EVENTS--is an action or occurence that happens to elements in the browser.
//When an event is been used , it must have is own handler hence called event handler which can also be called function name()


let isDark = false;

function updateUI(){
    let userName = document.getElementById('username');
    
    if(isDark){
        console.log(isDark);
        
        document.body.style.backgroundColor = '#fff';
        userName.innerHTML = 'Dark';
        userName.style.color = '#222'
    }
    else{
        document.body.style.backgroundColor = '#000';
        userName.innerHTML = 'Light';
        userName.style.color = '#fff'
    }

    isDark = !isDark

};






function getCalculatedValue(a, b = 30){
    return a + b;
}

console.log(getCalculatedValue(2, 8));


function getSum(a, b){
    console.log(a + b);
    
}

getSum(2, 4)