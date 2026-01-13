// MISC GLOBAL VARIABLES ///////////////////////////////////

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const allowRepeatLetters = false;
let gameNumber;
let wordList;
let temp = 0;

// THE GAME STATE OBJECT ///////////////////////////////////

let gameState;

// SETUP ///////////////////////////////////////////////////
// You shouldn't need to modify this.

function setup() {
  // The words array is defined in words.js
  simpleWords = words.filter(isSimpleWord);
  console.log(
    `Hello, worldle!`, // hahahahahaha
    `${words.length} words loaded`,
    `(${simpleWords.length} are simple)`
  );
  wordList = allowRepeatLetters ? words : simpleWords;

  noCanvas();
  initGameState();

  // Focus the canvas, rather than the codebox, upon Run.
  // NOTE: Remove this if you prefer.
  this.focus();
}

function isSimpleWord(word) {
  for (let i = 0; i < word.length; i++) {
    if (word.slice(i + 1).indexOf(word[i]) !== -1) {
      return false;
    }
  }
  return true;
}

function initGameState() {
  if (gameNumber === undefined) {
    gameNumber = round(random(wordList.length - 1));
  }
  const goalWord = wordList[gameNumber];
  console.log(`gameNumber = ${gameNumber}, goalWord = ${goalWord}`);
  if (!allowRepeatLetters && !isSimpleWord(goalWord)) {
    console.log("ERROR: How did a non-simple word get chosen ?!?");
  }

  gameState = {
    goalWord: goalWord,
    gameOver: false,
    currentGuess: "",
    numberOfGuesses: 0,
  };

  displayMessage("Good luck!");
}

// EVENTS ////////////////////////////////////////////////////////////
// You shouldn't need to modify this.

function keyPressed() {
  keyOrButtonPressed(key);
}

// "MAIN" FUNCTION ///////////////////////////////////////////////////

function keyOrButtonPressed(theKey) {
  if (!gameState.gameOver) {
    theKey = theKey.toUpperCase();
    console.log("keyOrButtonPressed:", theKey);
    if (alphabet.indexOf(theKey) !== -1) {
      if(gameState.currentGuess.length < 5) {
        gameState.currentGuess = gameState.currentGuess + theKey;
        // changes appearance of tiles as row gets filled
        let span = document.getElementsByClassName("tile")[temp];
        span.innerText = theKey;
        span.classList.add("tile-filled");
        temp++;
      }
    } else if (theKey === "BACKSPACE" || theKey === "DELETE") {
      if(gameState.currentGuess.length > 0) {
        gameState.currentGuess = gameState.currentGuess.slice(0, gameState.currentGuess.length - 1);
        let span = document.getElementsByClassName("tile")[temp - 1];
        span.innerText = "";
        span.classList.remove("tile-filled");
        temp--;
      }
    } else if (theKey === "ENTER") {
      if (gameState.currentGuess.length < 5) {
        displayMessage("Not enough letters");
      } else if (checkRepeat()) {
        displayMessage("Repeat letters not allowed");
        clearGuess();
      } else if (!isCurrentGuessInWordList()) {
        displayMessage("Not in word list");
        clearGuess();
      } else {
        commitCurrentGuess();
      }
    }
    console.log(gameState.currentGuess);
  }
}

// HELPER FUNCTIONS ////////////////////////////////////////////////////
function displayMessage(str){
  const startTime = millis();
  const endTime = millis() + 5000;
  let message = document.getElementById("message-panel");
  while(millis() >= startTime && millis() < endTime) {
    message.innerText = str;
  }
  message.innerText = "";
}

function isCurrentGuessInWordList() {
  const word = gameState.currentGuess.toLowerCase();
  console.log(word, wordList.includes(word));
  return(wordList.includes(word));
}

function commitCurrentGuess() {
  gameState.numberOfGuesses++;
  console.log("current guess committed.");
  colorCurrentGuess(gameState.currentGuess);
  gameState.currentGuess = "";
}

function colorCurrentGuess(word) {
  let lettersCorrect = 0;
  console.log(temp);
  console.log("committed guess is " + word);
  goalWord = gameState.goalWord.toUpperCase();
  console.log("goalword is " + goalWord);
  for(let i = 0; i < 5; i++) {
    const letter = word[i];
    console.log(letter);
    if (goalWord.indexOf(letter) === i) {
      let greenTile = document.getElementsByClassName("tile")[temp - (5 - i)];
      greenTile.classList.add("letter-green");
      // changes color of visual keyboard
      const btn = document.getElementById(letter);
      btn.style.backgroundColor = "mediumseagreen";
      btn.style.color = 'white';
      // checks if user has guessed the whole word
      lettersCorrect++;
      if(lettersCorrect === 5) {
        gameState.gameOver = true;
        gameWon();
      }
    } else if (goalWord.indexOf(letter) === -1) { 
      let grayTile = document.getElementsByClassName("tile")[temp - (5 - i)];
      grayTile.classList.add("letter-gray");
      // changes color of visual keyboard
      const btn = document.getElementById(letter);
      btn.style.backgroundColor = "darkgray";
      btn.style.color = 'white';
    } else {
      let yellowTile = document.getElementsByClassName("tile")[temp - (5 - i)];
      yellowTile.classList.add("letter-yellow");
      // changes color of visual keyboard
      const btn = document.getElementById(letter);
      btn.style.backgroundColor = "#D3B829";
      btn.style.color = 'white';
    }
  }
}

function gameWon() {
  // displays different win messages based on how many guesses the user had remaining
  const remainingGuesses = 6 - gameState.numberOfGuesses;
  if (remainingGuesses === 5) {
    displayMessage("Go buy a lottery ticket honestly. (Or stop checking console.)");
  } else if (remainingGuesses > 1) {
    displayMessage("Great job! You guessed the word with " + remainingGuesses + " tries left!");
  } else {
    displayMessage("Phew, close call!");
  }
}

function checkRepeat() {
  for(let i = 0; i < gameState.currentGuess.length; i++) {
    const firstOccur = gameState.currentGuess.indexOf(gameState.currentGuess[i]);
    const lastOccur = gameState.currentGuess.lastIndexOf(gameState.currentGuess[i]);
    if (firstOccur !== lastOccur) {
      return true;
    }
  }
  return false;
}

function clearGuess() {
  // clears row of current guess so user can try again
  for(let i = 0; i < gameState.currentGuess.length; i++) {
    let span = document.getElementsByClassName("tile")[temp - 1];
    span.innerText = "";
    span.classList.remove("tile-filled");
    temp--;
  }
  gameState.currentGuess = "";
}