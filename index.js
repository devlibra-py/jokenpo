const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
let humanScoreDisplay = 0;
let machineScoreDisplay = 0;

const options = [rock, paper, scissors];

function machineJokenpo() {
  const machineChoice = options[Math.floor(Math.random() * options.length)];
  return machineChoice.value;
}

function jokenpo(e) {
  const humanScore = document.getElementById("your-score");
  const machineScore = document.getElementById("machine-score");
  const humanChoice = e.currentTarget.id;
  const machineChoice = machineJokenpo();

  if (humanChoice === machineChoice) {
    alert("Empate!");
  } else if (
    (humanChoice === "rock" && machineChoice === "scissors") ||
    (humanChoice === "paper" && machineChoice === "rock") ||
    (humanChoice === "scissors" && machineChoice === "paper")
  ) {
    alert("Você ganhou!");
    humanScoreDisplay++;
    humanScore.innerHTML = humanScoreDisplay;
  } else {
    alert("Você perdeu!");
    machineScoreDisplay++;
    machineScore.innerHTML = machineScoreDisplay;
  }
}

rock.addEventListener("click", jokenpo);
paper.addEventListener("click", jokenpo);
scissors.addEventListener("click", jokenpo);
