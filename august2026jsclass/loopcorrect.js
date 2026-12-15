// for(let val = 1; val <= 40; val++){
//     console.log(val);

// }

// for(let val = 40; val >= 1; val--){
//     console.log(val);

// }

// for(let i = 1; i <= 5; i++){
//     for(let j = 1; j <= 12; j++){
//        console.log(`${i} x ${j} = ${i * j}`);

//     }
// }

function generateTables() {
  let inp1 = Number(document.getElementById("input1").value);
  let inp2 = Number(document.getElementById("input2").value);
  let displayTables = document.getElementById("displayTables");

  let input1 = document.getElementById("input1");
  let input2 = document.getElementById("input2");

  if (input1.value < input2.value) {
    displayTables.innerHTML = "";

    for (let index = inp1; index <= inp2; index++) {
      let div = document.createElement("div");

      for (let j = 1; j < 13; j++) {
        div.innerHTML += `${index} x ${j} = ${index * j}<br>`;
      }

      displayTables.appendChild(div);
    }
  }
}


let array = ['a', '', null, 1,2,3,4,,5,6,7,,8,9,10,11,12,13,14,15];

console.log(array);



for(let i = 1; i <= array.length; i++){
    let display = document.getElementById("display");

    display.innerHTML = i;
}

