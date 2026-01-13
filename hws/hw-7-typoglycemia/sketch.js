// Natalie Ng
// I looked up how to use random() without the p5 library on stack overflow URL:https://stackoverflow.com/questions/5915096/get-a-random-item-from-a-javascript-array
// Kaylin gave me advice and showed me how to set up my survey to generate elements dynamically! Many thanks to her
// I really learned a lot from this course and enjoyed the process, thank you Professor Ravi and Anton for all the hours you put into it!

////////////////////////////////////////////////////////////
// Survey state

let inProgress = true;
let currentQuestionIndex = 0;
let currentQuestionDisplayed = false;
let startTime;
let endTime;
let responses = [];
let typoType;

////////////////////////////////////////////////////////////
// Top-level initialization code

document.getElementById("submitAnswer").addEventListener("click", submitAnswer);
document.getElementById("startSurvey").addEventListener("click", startSurvey);
document.getElementById("nextQuestion").addEventListener("click", nextQuestion);

// starting screen
document.getElementById("startContainer").style.display = "block";
document.getElementById("container").style.display = "none";

////////////////////////////////////////////////////////////
// Event handlers

function startSurvey() {
  document.getElementById("startContainer").style.display = "none";
  displayQuestion();
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < 10) {
    displayQuestion();
  } else {
    endSurvey();
  }
}

function displayQuestion() {
  document.getElementById("container").style.display = "block";
  const currentPage = currentQuestionIndex + 1;

  // injects sentence with random typo type
  typoType = randomTypo();
  const newSentence = injectTyposIntoSentence(
    typoType,
    tasks[currentQuestionIndex].sentence
  );

  const submitAnswer = document.getElementById("submitAnswer");
  const nextQuestion = document.getElementById("nextQuestion");
  const container = document.getElementById("container");
  container.innerText = "";
  
  // stores data for element creation
  let newElement = [
    { id: "pageHeader", type: "h1", str: "Page " + currentPage + " / 10" },
    { id: "sentence", type: "p", str: newSentence },
    { id: "questionHeader", type: "h1", str: "Question" },
    { id: "question", type: "p", str: tasks[currentQuestionIndex].question }
  ];
  
  // creates elements page header, sentence, question header, and question
  for (let i = 0; i < newElement.length; i++) {
    let element = document.createElement(newElement[i].type);
    element.setAttribute("id", newElement[i].id);
    let text = document.createTextNode(newElement[i].str);
    element.appendChild(text);
    container.appendChild(element);
  }
  
  // creates answer options
  for (let i = 0; i < tasks[currentQuestionIndex].answers.length; i++) {
    const ans = document.createElement("input");
    ans.setAttribute("type", "radio");
    ans.setAttribute("name", "radioOption");
    ans.setAttribute("id", tasks[currentQuestionIndex].answers[i]);
    ans.setAttribute("value", tasks[currentQuestionIndex].answers[i]);
    
    const label = document.createElement("label");
    label.setAttribute("for", tasks[currentQuestionIndex].answers[i]);
    label.innerHTML = tasks[currentQuestionIndex].answers[i] + "<br />";
    
    container.appendChild(ans);
    container.appendChild(label);
  }

  // adds buttons to container
  container.appendChild(submitAnswer);
  container.appendChild(nextQuestion);
  document.getElementById("nextQuestion").style.display = "none";

  // start timer
  startTime = Date.now();
}

function randomTypo() {
  let types = [N, BEG, BEG_INT, MID_INT, END_INT, END];
  let type = types[Math.floor(Math.random() * types.length)];
  return type;
}

function submitAnswer() {
  // ends timer
  endTime = Date.now();
  const timeTaken = endTime - startTime;

  const radioOptions = document.getElementsByName("radioOption");
  let answer;
  for (const radioOption of radioOptions) {
    if (radioOption.checked) {
      answer = radioOption.value;
    }
  }

  // extends responses array
  responses.push({
    sentence: tasks[currentQuestionIndex].sentence,
    condition: typoType,
    typoSentence: document.getElementById("sentence").innerText,
    question: tasks[currentQuestionIndex].question,
    selectedAnswer: answer,
    correct:
      answer ===
      tasks[currentQuestionIndex].answers[
        tasks[currentQuestionIndex].correctAnswer
      ],
    displayTime: startTime,
    timeElapsed: timeTaken,
    fontFamily: "Helvetica",
    fontSize: "14px",
  });
  console.log(responses);
  
  document.getElementById("nextQuestion").style.display = "block";
}

function endSurvey() {
  const container = document.getElementById("container");
  container.innerText = "";
  let endText = document.createElement("p");
  let str = document.createTextNode("You have finished the survey. Thank you for your time, have a great day!");
  endText.appendChild(str);
  container.appendChild(endText);
}
