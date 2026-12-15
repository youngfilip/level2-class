let card = [];

let rndNumber;

function generate() {
  rndNumber = Math.floor(Math.random() * 747467575) + 1;

  codeInput.value = rndNumber;
}

function save() {
  codeInput.value = "";

  let users = {
    network: network.value,
    amount: amount.value,
    pin: "",
    status: "Unused",
    dateCreated: new Date().toLocaleDateString(),
    dateUsed: "Not yet used",
  };

  if (network.value === "MTN") {
    users.pin = `*777*${rndNumber}#`;
  } else if (network.value === "GLO") {
    users.pin = `*555*${rndNumber}#`;
  } else if (network.value === "AIRTEL") {
    users.pin = `*123*${rndNumber}#`;
  } else if (network.value === "9MOBILE") {
    users.pin = `*999*${rndNumber}#`;
  }

  card.push(users);

  updateUI();
}

function updateUI() {
  let tableBody = document.getElementById("tableBody");

  tableBody.innerHTML = "";

  card.forEach((items, index) => {
    tableBody.innerHTML += `
            <tr>
                <th scope="row">${index + 1}</th>
            
                <td>${items.network}</td>
                <td>${items.amount}</td>
                 <td>${items.pin}</td>
                <td>${items.status}</td>
                 <td>${items.dateCreated}</td>
                <td>${items.dateUsed}</td>
                 <td><button>Delete</button></td>            
            </tr>

        
        `;
  });
  // for(let i = 0; i < card.length; i++){
  //     tableBody.innerHTML += `

  //         <tr>
  //             <th scope="row">${i + 1}</th>
  //             <td>${card[i].network}</td>
  //             <td>${card[i].amount}</td>
  //             <td>${card[i].pin}</td>
  //             <td>${card[i].status}</td>
  //             <td>${card[i].dateCreated}</td>
  //             <td>${card[i].dateUsed}</td>
  //            <td> <button>Delete</button></td>
  //         </tr>

  //     `
  // }
};

function recharge(){
    let rechargePin = document.getElementById("pin").value;
    let index = card.findIndex((items)=> items.pin === rechargePin.trim());

    if(index !== -1){
        let today = new Date().toLocaleDateString()
        card[index].status = 'used';
        card[index].dateUsed = today;
        
        alert('Recharge successful');

        updateUI()
    }
    else{
        alert("pin not found!")
    }
    
}


