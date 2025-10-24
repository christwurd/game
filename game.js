



let humanScore = 0;
let computerScore = 0;
const totalRounds = 5;

function getComputerChoice() {
  const chars = ["rock", "paper", "scissors"];
  return chars[Math.floor(Math.random() * chars.length)];
}

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
    return "tie";
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
    humanScore++;
    return "human";
  } else {
    console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
    computerScore++;
    return "computer";
  }
}

function playGame() {
  for (let i = 1; i <= totalRounds; i++) {
    console.log(`\nRound ${i} of ${totalRounds}`);
    const humanChoice = prompt("Pick Rock, Paper, or Scissors:");
    const computerChoice = getComputerChoice();

    console.log("Computer chose:", computerChoice);
    playRound(humanChoice, computerChoice);
    console.log(`Current Score → You: ${humanScore}, Computer: ${computerScore}`);
  }

  // Final result
  console.log("\nFinal Result:");
  if (humanScore > computerScore) {
    console.log(`🎉 You win the game! Final Score: ${humanScore} - ${computerScore}`);
  } else if (humanScore < computerScore) {
    console.log(`💀 You lose the game! Final Score: ${humanScore} - ${computerScore}`);
  } else {
    console.log(`🤝 It's a draw! Final Score: ${humanScore} - ${computerScore}`);
  }
}

// Start the game
playGame();

