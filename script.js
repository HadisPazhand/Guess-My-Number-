"use strict";
/*
console.log(document.querySelector('.message').textContent);
document.querySelector('.message').textContent = 'Correct secretNumber!';
//console.log(document.querySelector('.message').textContent);

document.querySelector('.secretNumber') .textcontent = 13;
document.querySelector('.score') .textContent = 10;

document.querySelector('.guess') .value = 23;
console.log(document.querySelector('.guess') .value);
*/
// const x = function() {
//     console.log(23);
// };
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20; // score part
let highscore = 0;

const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
}; // to avoid repeting that code

document.addEventListener("DOMContentLoaded", function () {
  const checkButton = document.querySelector(".check");
  checkButton.addEventListener("click", function () {
    const guess = Number(document.querySelector(".guess").value);

    //  game objectivs
    console.log(guess, typeof guess);

    if (!guess) {
      //document.querySelector('.message').textContent = '⛔ NO NUMBER!'; // when player doesnt put input
      displayMessage("⛔ NO NUMBER!");
    } else if (guess === secretNumber) {
      // when player wins
      //document.querySelector('.message').textContent = '✅Correct Number!';
      displayMessage("✅Correct Number!");

      document.querySelector(".number").textContent = secretNumber;

      document.querySelector("body").style.backgroundColor = "#60b347"; // to make background green when guess right
      document.querySelector(".number").style.width = "30rem"; // makes number backgriund wide when guessed correct

      if (score > highscore) {
        highscore = score;
        document.querySelector(".highscore").textContent = highscore;
      }
      // again button ; to restart the game
      document.querySelector(".again").addEventListener("click", function () {
        score = 20;
        secretNumber = Math.trunc(Math.random() * 20) + 1;

        //document.querySelector('.message').textContent = 'Start guessing...';
        displayMessage("Start guessing...");
        document.querySelector(".score").textContent = score;
        document.querySelector(".number").textContent = "?";
        document.querySelector(".guess").value = "";

        document.querySelector("body").style.backgroundColor = "#222"; // to make background green when guess right
        document.querySelector(".number").style.width = "15rem"; // makes number backgriund wide when guessed correct
      });
      // when guess is wrong
    } else if (guess !== secretNumber) {
      if (score > 1) {
        displayMessage(guess > secretNumber ? "📈Too high!" : "📉Too Low!"); // ternary opertor

        score = score - 1;
        document.querySelector(".score").textContent = score;
      } else {
        // when game is lost
        //document.querySelector('.message').textContent = '👎You lost the game!';
        displayMessage("👎You lost the game!");
        document.querySelector(".score").textContent = 0;
      }
    }
  });
});
