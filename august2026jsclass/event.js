//addEventlister()

let playBtn = document.getElementById("play");

console.log(playBtn);


let audio = new Audio("./audio/Barry_Jhay_-_See_Me_See_God_SMSG__Tunesloaded.com.ng.mp3");

console.log(audio);


playBtn.addEventListener("click", ()=>{
    audio.play()
    
})

let pauseBtn = document.getElementById("pause");

pauseBtn.addEventListener("click", ()=>{
    audio.pause()
});

let playPauseBtn = document.getElementById("playpause");

playPauseBtn.addEventListener("click", ()=>{
    // if(audio.paused){
    //     audio.play()
    // }
    // else{
    //     audio.pause()
    // }

    audio.paused ? audio.play() : audio.pause()

});

//LOCALSTORAGE-- IS A BROWSER STORAGE THAT STORES STRING VALUES AS AN OBJECT WITH KEYS AND VALUES.

//setItem()

let user1 = 'Femi';

localStorage.setItem("user1", user1);
localStorage.setItem("user2", 'Tonia');
localStorage.setItem("user3", 'paul');

let userAge = 12;

localStorage.setItem("userage", userAge)

localStorage.setItem("isAlive", true)

//getItem()

let newUserAge = localStorage.getItem("userage");
console.log(newUserAge);

let display = document.getElementById("display")

let status = localStorage.getItem("isAlive");

console.log(status);

display.innerHTML = status ? "Yes i am alive" : "No, am late"


//key()

let key = localStorage.key(2);
console.log(key);


//JSON---(JAVASCRIPT OBJECT NOTATION)
//json.stringify is used to stringify an object format
//json.parse is use to generate a stringify object into a data type object

let users = {
    firstname: "Latunde",
    lastname: "Ayomide",
    username: "Ay.dot",
    email: "Latuns@gmail.com",
    password: "123456"
};

localStorage.setItem("users", JSON.stringify(users))

let myUser = JSON.parse(localStorage.getItem("users"));

console.log(myUser);

display.innerHTML = myUser.firstname;

//removeItem()

localStorage.removeItem("userage")


//clear()

// localStorage.clear()
