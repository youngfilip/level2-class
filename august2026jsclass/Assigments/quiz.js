let index = 0;
let questions = [
  {
    quest: "Who is your instructor?",
    option: ["Teslim", "Ben", "Dammy", "Mike"],
    answer: "Dammy",
    choosen: "",
  },
  {
    quest: "Who is the president of Nigeria?",
    option: ["Tinubu", "Ben", "Dammy", "Mike"],
    answer: "Tinubu",
    choosen: "",
  },
  {
    quest: "What is a Nonu?",
    option: [
      "Teslim",
      "Name of any person, animal, place or things.",
      "Dammy",
      "Mike",
    ],
    answer: "Name of .....",
    choosen: "",
  },
  {
    quest: "Capital of Nigeria?",
    option: ["Teslim", "Ben", "Abuja", "Mike"],
    answer: "Abuja",
    choosen: "",
  },
  {
    quest: "Capital of Oyo?",
    option: ["Ibadan", "Ben", "Dammy", "Mike"],
    answer: "Ibadan",
    choosen: "",
  },
];



let displayQuestions = document.getElementById('qshow')
let displayOptions = document.getElementById("oshow");
let progress = document.getElementById("progress")

function showQuestion() {
  if (index < 0) index = 0;
  if (index >= questions.length) index = questions.length - 1;

  
  

  // document.getElementById("oshow").innerHTML = "";
  displayOptions.innerHTML = '';
  displayQuestions.innerHTML = questions[index].quest;
  progress.innerHTML =
    `Question ${index + 1} of ${questions.length}`;

  questions[index].option.forEach((el) => {
    console.log(el);
    
  
    
    displayOptions.innerHTML += `<p>
                    <input  type="radio" name="option" onclick="handleCheck('${el}')" ${el == questions[index].choosen ? "checked" : ""}> ${el}
                    </p>`;
  });
}

function controls(direction) {

  console.log(direction);
  
 

  if (direction === "next" && index < questions.length - 1) {
    index++;
  } else if (direction === "prev" && index > 0) {
    index--;
  } else {
    alert("No more question");
  }
  showQuestion();
}

function handleCheck(answer) {
  console.log(answer);
  
  questions[index].choosen = answer;
}

function mySubmit() {
  let scores = document.getElementById("scores")
  let unanswered = questions.some((q) => q.choosen === "");
  if (unanswered) {
    console.log(unanswered);
    
    alert("Please answer all questions before submitting.");
    return;
  }

  let score = questions.filter((el) => el.answer === el.choosen).length;
  console.log(score);
  
  scores.innerHTML =
    `Your score is ${score} / ${questions.length}`;
}

showQuestion();




let arr = ['car', 'dog', 'pencil', 'pc'];

let myFilter = arr.filter((el)=> el == 'cars');
console.log(myFilter);
