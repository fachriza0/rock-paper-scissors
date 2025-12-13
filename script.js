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
    if (humanScore == 5){
        let para2 = document.createElement("p")
        para2.textContent = "Congratulations, you have defeated the Computer. Press any choice to play again"
        result.appendChild(para2)
        humanScore = 0;
        computerScore = 0;
    }
    if (computerScore == 5){
        let para2 = document.createElement("p")
        para2.textContent = "You have fallen to the Computer. Press any button to play another game"
        result.appendChild(para2)
        humanScore = 0;
        computerScore = 0;
    }
    if (humanChoice === "paper" && computerChoice === "rock" || humanChoice === "rock" && computerChoice === "scissors" || humanChoice === "scissors" && computerChoice === "paper"){
            if (humanScore == 4){
                humanScore++
                let para = document.createElement("p")
                para.textContent = "You chose " + humanChoice + ". Computer chose " + computerChoice + "\nYou won \n Your Score: " + humanScore + ", Computer Score: " + computerScore
                result.appendChild(para)
                let para2 = document.createElement("p")
                para2.textContent = "Congratulations, you have defeated the Computer. Press any choice to play again"
                result.appendChild(para2)
                humanScore = 0;
                computerScore = 0;
            }
        console.log("You chose " + humanChoice + ". Computer chose " + computerChoice)
        humanScore++
        // console.log("You won")
        // console.log("Your Score: " + humanScore + ", Computer Score: " + computerScore)
        let para = document.createElement("p")
        para.textContent = "You chose " + humanChoice + ". Computer chose " + computerChoice + "\nYou won \n Your Score: " + humanScore + ", Computer Score: " + computerScore
        result.appendChild(para)
        return humanChoice + computerChoice
    } else if (humanChoice === computerChoice){
        // console.log("You chose " + humanChoice + ". Computer chose " + computerChoice)
        // console.log("It's a tie")
        // console.log("Your Score: " + humanScore + ", Computer Score: " + computerScore)
        let para = document.createElement("p")
        para.textContent = "You chose " + humanChoice + ". Computer chose " + computerChoice + "\nIt's a tie \n Your Score: " + humanScore + ", Computer Score: " + computerScore
        result.appendChild(para)
        return humanChoice + computerChoice
    } else {
        if (computerScore == 4){
            computerScore++
            let para = document.createElement("p")
            para.textContent = "You chose " + humanChoice + ". Computer chose " + computerChoice + "\nYou lost \n Your Score: " + humanScore + ", Computer Score: " + computerScore
            result.appendChild(para)
            let para2 = document.createElement("p")
            para2.textContent = "You have fallen to the Computer. Press any button to play another game"
            result.appendChild(para2)
            humanScore = 0;
            computerScore = 0;
        }
        console.log("You chose " + humanChoice + ". Computer chose " + computerChoice)
        computerScore++
        // console.log("You lost")
        // console.log("Your Score: " + humanScore + ", Computer Score: " + computerScore)
        let para = document.createElement("p")
        para.textContent = "You chose " + humanChoice + ". Computer chose " + computerChoice + "\nYou lost \n Your Score: " + humanScore + ", Computer Score: " + computerScore
        result.appendChild(para)
        return humanChoice + computerChoice
    }
}



// function playGame(){
//     for (let i = 0; i < 5; i++){
//         playRound(getPlayerChoice(), getComputerChoice())   
//     }
//     if (humanScore > computerScore){
//         alert("Congratulations, you won")
//     } else if (computerScore > humanScore){
//         alert("You Lost")
//     } else {
//         alert("It's a tie")
//     }
// }

// playGame();

const container = document.querySelector(".container")
const result = document.querySelector(".result")

const rock = document.querySelector(".rock")
    rock.addEventListener('click', function(){
        let choice = "rock"
        playRound(choice, getComputerChoice())
    })
const paper = document.querySelector(".paper")
    paper.addEventListener('click', function(){
        let choice = "paper"
        playRound(choice, getComputerChoice())
    })
const scissors = document.querySelector(".scissors")
    scissors.addEventListener('click', function(){
        let choice = "scissors"
        playRound(choice, getComputerChoice())
    })

rock.textContent = "Rock"
paper.textContent = "Paper"
scissors.textContent = "Scissors"