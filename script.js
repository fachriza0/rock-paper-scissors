let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let choice = Math.floor(Math.random() * 9) + 1
    if (choice <= 3){
        console.log("Rock")
    } else if (choice <= 6){
        console.log("Paper")
    } else {
        console.log("Scissors")
    }
}

function getPlayerChoice(){
    let choice = prompt("Rock, Paper, Scissors?").toLowerCase();
    if (choice === "rock"){
        console.log("Rock")
    } else if (choice === "paper"){
        console.log("Paper")
    } else if (choice === "scissors"){
        console.log("Scissors")
    } else {
        console.log("Wrong Input")
        getPlayerChoice();
    }
}

