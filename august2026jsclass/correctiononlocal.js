// let user = JSON.parse(localStorage.getItem("user")||[])

let user = []

console.log(user);


let signupPage = document.getElementById("sign-up")

let firstName = document.getElementById('firstname')
let lastName = document.getElementById('lastname')
let myPass = document.getElementById('password')
let conPass = document.getElementById('confirmpass')
let email = document.getElementById('mail')

signupPage.addEventListener('click', ()=>{
    // console.log('CLinton olodo');
    if (!firstName.value || !lastName.value || !myPass.value || !conPass.value){
        alert('Fill in the require field')
        return;
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (emailRegex.test(email.value)){
        alert('Please enter valid mail')
        return;
    }

    let passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

    if (passwordRegex.test(myPass.value)){
        alert("")
        return;
    }
    if (passwordRegex.test(conPass.value)){
        alert("")
        return;
    }


    let userInfo = {
        firstName : firstName.value,
        lastName : lastName.value,
        Email : email.value,
        password : myPass.value
    }


    


    user.push(userInfo)

    localStorage.setItem("user", JSON.stringify(user))



    
})

let myLogin = document.getElementById('mylogin')














myLogin.addEventListener("click", ()=>{
    window.location.href = "./calculator.html"
    // document.getElementById("loginPage").style.display = "none";
    // document.getElementById("signupPage").style.display ="block";
})



function showLogin(){
    document.getElementById("signupPage").style.display = "none";
    document.getElementById("loginPage").style.display = "block";
}