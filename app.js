


var Questions = [
  {
    question: "What is the capital of Pakistan?",
    option1: "Karachi",
    option2: "Lahore",
    option3: "Islamabad",
    correctAnswer: "Islamabad"
  },
  {
    question: "Which language is used for styling web pages?",
    option1: "HTML",
    option2: "CSS",
    option3: "Java",
    correctAnswer: "CSS"
  },
  {
    question: "Which tag is used to create a hyperlink?",
    option1: "<img>",
    option2: "<a>",
    option3: "<p>",
    correctAnswer: "<a>"
  },
  {
    question: "JavaScript is a ____ language.",
    option1: "Programming",
    option2: "Markup",
    option3: "Database",
    correctAnswer: "Programming"
  },
  {
    question: "Which company developed JavaScript?",
    option1: "Google",
    option2: "Microsoft",
    option3: "Netscape",
    correctAnswer: "Netscape"
  }
];

var index = 0;
var score = 0;

var btn = document.getElementById("btn");
var getques = document.getElementById("ques");
var getopt1 = document.getElementById("opt1");
var getopt2 = document.getElementById("opt2");
var getopt3 = document.getElementById("opt3");
var timer = document.getElementById("timer");

var min = 10;
var sec = 59;

var interval = setInterval(function(){
    timer.innerHTML = `${min} : ${sec < 10 ? '0' + sec : sec}`; 
    
    if (min === 0 && sec === 0) {
        clearInterval(interval); 
        alert("Time's Up!");
        finishQuiz();
        return;
    }

    sec--;
    if(sec < 0){
        min--;
        sec = 59;
    }
}, 1000);

function finishQuiz() {
    clearInterval(interval);
    var percentage = ((score / Questions.length) * 100);
    
    document.body.innerHTML = `
        <div class="main" style="text-align: center; color: white; margin-top: 50px; font-family: sans-serif;">
            <h1 style="font-size: 36px; margin-bottom: 20px;">Quiz Completed!</h1>
            <hr style="border: 1px solid rgba(255,255,255,0.3); width: 80%; margin: 0 auto;">
            <p style="font-size: 22px; margin: 15px 0; color: black;">Total Questions: <b>${Questions.length}</b></p>
            <p style="font-size: 22px; margin: 15px 0; color: black;">Correct Answers: <b>${score}</b></p>
            <h2 style="font-size: 28px; background: rgba(0,0,0,0.2); display: inline-block; padding: 10px 20px; border-radius: 10px; margin-top: 20px;">
                Your Percentage: ${percentage.toFixed(2)}%
            </h2>
        </div>
    `;
}


function nextQuestion(){
    var getoptions = document.getElementsByName("options");
    
    if (index > 0) {
        for(var i = 0 ; i < getoptions.length ; i++){
            if(getoptions[i].checked){
                var selectedvalue = getoptions[i].value;
                var selectedAns = Questions[index-1][`option${selectedvalue}`];
                var correctAnswer = Questions[index-1].correctAnswer;

                if(selectedAns == correctAnswer){
                    score++;
                }
                getoptions[i].checked = false;
            }
        }
    }

    btn.disabled = true;
    if(index >= Questions.length){
        finishQuiz(); 
    }
    else{
        getques.innerText = Questions[index].question;
        getopt1.innerText = Questions[index].option1;
        getopt2.innerText = Questions[index].option2;
        getopt3.innerText = Questions[index].option3;
        index++;
    }
}

function clicked(){
    btn.disabled = false;
}

nextQuestion();

























































































