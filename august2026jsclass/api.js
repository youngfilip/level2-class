//API---APPLICATIOM PROGRAMMING INTERFACE

//A PROMISE-- IS THE EVENTUAL COMPLETION OR FAILURE OF AN ASYCHRONOUS OPERATION(REQUEST);

//PROMISES IS IN 3 STATES
//1. PENDING STATE
//2. FULFILLED STATE
//3. REJECTED STATE (FAILED)

//HTTP METHODS
//CRUD --
//C--REATE--POST METHOD
//R-EAD GET METHOD
//U-PDATE --PUT OR PATCH
//DELETE

//fetch()---is  an inbuilt method in javascript to consume an API. It accept two parameters which the api Url and api key
//axios()

//DOMCONTENTLOADED--IS AN JS IN BUILT EVENT THAT PREVENTS SCRIPT FROM RUNING BEFORE AN ELEMENT IS RENDER IN THE DOM.

//There are two ways to resolve promises

//async/await (try/catch)

let display = document.getElementById("display");
let errorMessage = document.getElementById("error");
let spinner = document.getElementById("spinner");

document.addEventListener("DOMContentLoaded", () => {
  const getAllProducts = async () => {
    try {

        const response = await fetch("https://fakestoreapi.com/products");

        console.log(response);

        const productData = await response.json();

        console.log(productData);

        spinner.style.display = 'none';
        errorMessage.innerHTML = ""

        

        productData.forEach((product)=>{
           const {image, title, description, category, price} = product;

           const div = document.createElement("div");

           console.log(div);
           

           div.style.border = '2px solid black';
           div.style.width = '500px';
           div.style.padding = "1rem"

           div.innerHTML += `
                <P>${category}</P>
                  <img src="${image}" alt="" style="width:200px;">
                  <h2 style="font-size:1.2em;">${title}</h2>
                  <p>${description.slice(0,90)}...</p>
                  <button>Read more</button>
                  <button>$${price}</button>
           `

          display.appendChild(div);





           
        })
        
        


    } catch (error) {
      console.log(error);
      spinner.style.display = 'block';
      errorMessage.innerHTML = "Error Fecthing Products..."
    }
  };

  getAllProducts();
});

//.then.catch
