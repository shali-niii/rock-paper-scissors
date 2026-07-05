function playGame(){
    let humanScore = 0;
    let computerScore = 0;
    function getComputerChoice(){
    const random = Math.random();

    if(random < 0.33){
        return "rock";
    }else if(random < 0.66){
        return "paper";
    }else{
        return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Enter rock, paper, or scissors:");
    return choice.toLowerCase();
}



function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();

    if(humanChoice == computerChoice){
        console.log("It's a tie!");
    }
    else if(
        (humanChoice == "rock" && computerChoice == "scissors")||
        (humanChoice == "paper" && computerChoice == "rock")||
        (humanChoice == "scissors" && computerChoice == "paper")
    ){
        humanScore++;
        console.log(`You win! ${humanChoice}beats ${computerChoice}`);
    }else{
        computerScore++;
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    }
    console.log(`Score -> You: ${humanScore}, Computer: ${computerScore}`);

}
for(let i = 1; i<= 5; i++){
         console.log(`--- Round ${i} ---`);

        const humanSelection = getHumanChoice();

        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);

    }


    console.log("=== Final Result ===");

    if (humanScore > computerScore) {

        console.log("🎉 You won the game!");

    } else if (computerScore > humanScore) {

        console.log("💻 Computer won the game!");

    } else {

        console.log("🤝 It's a tie game!");

    }
}

playGame();


