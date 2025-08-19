const choices = document.querySelectorAll(".choice");

let computerChoices = ["Rock", "Paper", "Scissors"];

let getRandomChoice = (options) => {
  let randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
};

let userSelection = document.getElementById("user");
let computerSelection = document.getElementById("computer");

let userScoreDisplay = document.getElementById("user_score");
let computerScoreDisplay = document.getElementById("computer_score");

let userScore = 0;
let computerScore = 0;

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");

    let compChoice = getRandomChoice(computerChoices);

    userSelection.textContent = userChoice;
    computerSelection.textContent = compChoice;

    if (userChoice === "Rock" && compChoice === "Paper") {
      computerScore++;
    } else if (userChoice === "Rock" && compChoice === "Scissors") {
      userScore++;
    } else if (userChoice === "Paper" && compChoice === "Rock") {
      userScore++;
    } else if (userChoice === "Paper" && compChoice === "Scissors") {
      computerScore++;
    } else if (userChoice === "Scissors" && compChoice === "Rock") {
      computerScore++;
    } else if (userChoice === "Scissors" && compChoice === "Paper") {
      userScore++;
    }

    userScoreDisplay.textContent = userScore;
    computerScoreDisplay.textContent = computerScore;
  });
});
