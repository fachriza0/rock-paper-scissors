let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let choice = Math.floor(Math.random() * 9) + 1
    if (choice <= 3){
        choice = "rock"
        console.log(choice)
        return choice;
    } else if (choice <= 6){
        choice = "paper"
        console.log(choice)
        return choice;
    } else {
        choice = "scissors"
        console.log(choice)
        return choice;
    }
}

function getPlayerChoice(){
    let choice = prompt("Rock, Paper, Scissors?").toLowerCase();
    if (choice === "rock"){
        console.log("Rock")
        return choice;
    } else if (choice === "paper"){
        console.log("Paper")
        return choice;
    } else if (choice === "scissors"){
        console.log("Scissors")
        return choice;
    } else {
        alert("Wrong Input")
        getPlayerChoice();
    }
}

function playRound(humanChoice, computerChoice){
    if (humanChoice === "paper" && computerChoice === "rock" || humanChoice === "rock" && computerChoice === "scissors" || humanChoice === "scissors" && computerChoice === "paper"){
        console.log("You chose " + humanChoice + ". Computer chose " + computerChoice)
        humanScore++
        console.log("You won")
        console.log("Your Score: " + humanScore + ", Computer Score: " + computerScore)
        return humanChoice + computerChoice
    } else if (humanChoice === computerChoice){
        console.log("You chose " + humanChoice + ". Computer chose " + computerChoice)
        console.log("It's a tie")
        console.log("Your Score: " + humanScore + ", Computer Score: " + computerScore)
        return humanChoice + computerChoice
    } else {
        console.log("You chose " + humanChoice + ". Computer chose " + computerChoice)
        computerScore++
        console.log("You lost")
        console.log("Your Score: " + humanScore + ", Computer Score: " + computerScore)
        return humanChoice + computerChoice
    }
}

function playGame(){
    for (let i = 0; i < 5; i++){
        playRound(getPlayerChoice(), getComputerChoice())   
    }
    if (humanScore > computerScore){
        alert("Congratulations, you won")
    } else if (computerScore > humanScore){
        alert("You Lost")
    } else {
        alert("It's a tie")
    }
}

playGame();