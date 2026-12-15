//ARRAY METHODS..

//Array -- is a collection of items
//every item in an array musthave an identify which is called index(es) and length(the total number of items in the  array).

let arr = [
  {
    name: "Tunji",
    occupation: "lawyer",
    favouriteMeal: ["rice", "yam", "semo"],
  },
  {
    name: "Samuel",
    occupation: "Doctor",
    favouriteMeal: ["dodo&egg", "yam", "semo"],
  },
  {
    name: "Seun",
    occupation: "Software developer",
    favouriteMeal: ["Tuwo", "yam", "semo"],
  },
  {
    name: "Tzolis",
    occupation: "Farmer",
    favouriteMeal: ["loosing", "yam", "semo"],
  },
];

console.log(arr);

console.log(arr[0].occupation);
console.log(arr.length);

//1.pop()

arr.pop();

console.log(arr);

//2. push()

arr.push({}, "Mewe Tv", undefined);

console.log(arr);

//3. shift()

arr.shift();

console.log(arr);

//4. unshift()

arr.unshift(["mazda", "lexus", "toyota"]);

console.log(arr);

//5. includes()

let fruits = ["pawpaw", "banana", "mango", "cashew", "grape"];

console.log(fruits.includes("banana"));

//6. find()
let myFind = fruits.find((item) => item == "mango");

console.log(myFind);

//7. findIndex()

let myIndex = fruits.findIndex((item) => item !== -1);
console.log(myIndex);

//8. forEach()
fruits.forEach((dami, index) => {
  console.log(dami, index);
});

//9. map

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let myNum = num.map((items) => items * 2);

console.log(myNum);

//10. concat()

let mergedArray = fruits.concat(num);
console.log(mergedArray);

//11. reverse()

console.log(num.reverse());

//12. sort()

let alpha = [
  "z",
  "d",
  "c",
  "f",
  "g",
  "a",
  "p",
  "o",
  "i",
  "m",
  "t",
  "b",
  "y",
  "a",
  1,
  "A",
];

console.log(alpha.sort());

//13. slice()

fruits.slice(0, 2);

console.log(fruits);

//14. splice()

// console.log(fruits.splice(0, 1, 'nut'));

// console.log(fruits);

console.log("-------------------------------------------------/n");

let list = [];

function addList() {
  let inp = document.getElementById("input").value;
  let errorMessage = document.getElementById("error");

  let check = list.find((items) => items.toLowerCase() == inp.toLowerCase());

  if (check) {
    errorMessage.innerHTML = "Item already exist, try a new item.";
  } else {
    list.push(inp);
    errorMessage.innerHTML = "";
    updateUI();
  }
}

function updateUI() {
  let display = document.getElementById("display");

  display.innerHTML = "";
  list.forEach((items, index) => {
    display.innerHTML += `
            <div>
                <span>${index + 1}.</span>
            
                <span>${items}</span>
            
                <button onclick="del(${index})">Delete</button>
            
            </div>
        
        
        
        
        `;
  });
}

function del(params) {
  list.splice(params, 1);

  updateUI();
}
