//DOM AND EVENTS 

//DOM--DOCUMENT OBJECT MODEL

//in the dom js can be used to manipulate elements
//to style elements
//send a function to an elements

//SELECTORS CAN BE USED TO IDENTIFY/MODIFY AN ELEMENTS

//TYPES OF SELECTORS

//1. CLASS
//2. ID

//Properties for writing content in an element in the dom

//1. innerHTML
//2. innerText
//3. textContent

//Methods that can use to manipulate or target elements in the dom

//1. getElementById() -- is strictly restricted to id's only

let myParagraph = document.getElementById('paragraph');

console.log(myParagraph);

myParagraph.innerHTML = 'Jayjay is a better dribbler';

myParagraph.style.color = 'red';

myParagraph.style.fontSize = '3em';

myParagraph.style.fontWeight = '900';

myParagraph.style.backgroundColor = '#e8e8e8';


//2. getElementByClassName()


let myBtn = document.getElementsByClassName('btn');

console.log(myBtn);

myBtn.textContent = 'Signup'



//3. querySelector()

myBtn = document.querySelector('.btn');

console.log(myBtn);


myBtn.textContent = 'Signup';

myBtn.style.padding = '12px 18px';
myBtn.style.borderRadius = '5px';
myBtn.style.backgroundColor = 'crimson';
myBtn.style.color = 'white';
myBtn.style.border = 'none';
myBtn.style.fontSize = '1.2em'


let mySecondPara = document.querySelector('.paragraph')

console.log(mySecondPara);

mySecondPara.innerText = 'Hello Js ninjas!'

//4. querySelectorAll()

let myList = document.querySelectorAll('#list');

console.log(myList);


myList.forEach((items)=>{
    items.innerHTML  = 'My fav list'
})


//5.  createElemennt()


let div = document.getElementById('div');
console.log(div);

let p = document.createElement('p');

console.log(p);


p.innerHTML = 'Hello world';

p.style.fontSize = '2em'

div.appendChild(p)


