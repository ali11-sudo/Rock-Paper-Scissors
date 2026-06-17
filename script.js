function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function getComputerChoice() {
        const randomNumber = Math.random();
        if (randomNumber < 0.33) return "rock";
        if (randomNumber < 0.66) return "paper";
        return "scissors";
    }

    function getHumanChoice() {
        let input = prompt("Enter rock, paper, or scissors:");
        return input ? input.toLowerCase() : "";
    }

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        } else {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        }
    }

    // Play 5 rounds
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log(`Score: Human ${humanScore} - Computer ${computerScore}`);
    }

    // Final result
    if (humanScore > computerScore) console.log("You won the game!");
    else if (computerScore > humanScore) console.log("You lost the game!");
    else console.log("It's a draw!");
}

// Start the game
playGame();