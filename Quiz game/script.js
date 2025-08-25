let MCQS = [
  {
    question: "What is the full form of HTML?",
    options: [
      "A) Hyper Trainer Marking Language",
      "B) Hyper Text Markup Language",
      "C) High Text Machine Language",
      "D) Hyper Text Marketing Language"
    ],
    correct: "B"
  },
  {
    question: "What is the use of CSS?",
    options: [
      "A) For creating webpage structure",
      "B) For styling the webpage",
      "C) For creating databases",
      "D) For programming logic"
    ],
    correct: "B"
  },
  {
    question: "Why is JavaScript used?",
    options: [
      "A) For creating static content",
      "B) For interactivity and dynamic content",
      "C) For compressing images",
      "D) For web hosting"
    ],
    correct: "B"
  },
  {
    question: "In the <img> tag, which attribute specifies the image source?",
    options: [
      "A) href",
      "B) link",
      "C) src",
      "D) alt"
    ],
    correct: "C"
  },
  {
    question: "How do we set the background color in CSS?",
    options: [
      "A) color-background",
      "B) background",
      "C) bg-color",
      "D) background-color"
    ],
    correct: "D"
  }
];

    let scoreInc = 0;   

function createQuestionCard(questionText, optionsArray, index) {
  const container = document.querySelector(".container");

  // Clear old question
  container.innerHTML = "";

  // Question box
  const questionBox = document.createElement("div");
  questionBox.classList.add("question-box");

  const questionHeading = document.createElement("h2");
  questionHeading.textContent = questionText;
  questionBox.appendChild(questionHeading);

  // Options
  const optionsDiv = document.createElement("div");
  optionsDiv.classList.add("options");


  optionsArray.forEach(optionText => {
    const optionBtn = document.createElement("button");
    optionBtn.classList.add("option-btn");
    optionBtn.textContent = optionText;

    let score = document.querySelector("#score");
    // YAHI pe listener lagao
    optionBtn.addEventListener("click", function () {
      let selected = optionBtn.textContent[0]; // first letter (A, B, C, D)
      if (selected === MCQS[index].correct) {       // MCQS[0].correct = "B"
        console.log("correct");
        optionBtn.style.backgroundColor = "green";
        scoreInc = scoreInc+5;
        score.textContent = scoreInc;
      } else {
        console.log("incorrect");
        optionBtn.style.backgroundColor = "red";
      }
       document.querySelectorAll(".option-btn").forEach(btn => {
        btn.disabled = true;
       });
    });

    optionsDiv.appendChild(optionBtn);
  });

  container.appendChild(questionBox);
  container.appendChild(optionsDiv);
}

// Example usage for first question

let nextBtn = document.querySelector(".next-btn");
let progress = document.querySelector("#progress");
let result = document.querySelector(".result-page");
let container = document.querySelector(".container");
let final_score = document.querySelector("#final-score");

let count = 0;
nextBtn.addEventListener("click" ,function() {
    if(count<MCQS.length)
  {createQuestionCard(MCQS[count].question, MCQS[count].options, count);
    progress.textContent = `Question ${count+1} of 5`;
    count++;
  console.log("hi");}
  else{
    container.style.display = "none";
    result.style.display = "initial";
    final_score.textContent = scoreInc;
  }
});

let restartBtn = document.querySelector("#restartBtn");

restartBtn.addEventListener("click" , function(){
    result.style.display = "none";  
    container.style.display = "initial";

    let count = 0;
    let scoreInc = 0;
   document.querySelector("#score").textContent = "0";
   createQuestionCard(MCQS[currentIndex].question, MCQS[currentIndex].options, currentIndex);
   currentIndex++;

});

