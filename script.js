//Step 1
//Return the computer players selection of either rock, paper, or scissors
//Create a variable to store selection (getComputerChoice)

function computerChoice(num) {
    let result;
    if (num >=0 && num <=.33) {
        result = "rock"
    } else if (num > 0.33 && num <= .66) {
        result = "paper"
    } else {
        result = "scissors"
    }
    return result
}

//Declare the players score variables
//Create two new variables named humanScore and computerScore globally = 0
let humanScore = 0
let computerScore = 0

const rockButton = document.querySelector("#rockButton")
const paperButton = document.querySelector("#paperButton")
const scissorsButton = document.querySelector("#scissorsButton")
const humanScoreDisplay = document.querySelector("#humanScore")
const computerScoreDisplay = document.querySelector("#comScore")
const resultMessage = document.querySelector("#result")

//Create a new function called playRound with two parameters humanChoice and computerChoice
//humanChoice should be case-insensitive
//console.log with win/lose announcement and why
//increment the scores
function playRound (humanChoice, computerChoice) {
    let result;
    if (humanChoice.toLowerCase() === 'rock') {
        if (computerChoice === 'rock') {
            result = "It's a tie! You both chose Rock."
        } else if (computerChoice === 'scissors') {
            result = "You win! Rock beats Scissors."
            humanScore++
        } else {
            result = "You lose! Paper beats Rock."
            computerScore++
        }
    } else if (humanChoice.toLowerCase() === 'scissors') {
        if (computerChoice === 'rock') {
            result = "You lose! Rock beats Scissors."
            computerScore++
        } else if (computerChoice === 'scissors') {
            result = "It's a tie! You both chose Scissors."
        } else {
            result = "You win! Scissors beats Paper."
            humanScore++
        
        }
    } else {
        if (computerChoice === 'rock') {
            result = "You win! Paper beats Rock."
            humanScore++
        } else if (computerChoice === 'scissors') {
            result = "You lose! Scissors beats Paper."
            computerScore++
        } else {
            result = "It's a tie! You both chose Paper."
        }
    }
    return result
    return humanScore
    return computerScore
    console.log(result)
}

function gameReset() {
    humanScore = 0
    computerScore = 0
    humanScoreDisplay.textContent = humanScore
    computerScoreDisplay.textContent = humanScore
    resultMessage.textContent = ""
}


paperButton.addEventListener("click", (event) => {
    console.log(event)
    let randomnumber = Math.random()
    let getComputerChoice = computerChoice(randomnumber)
    let round = playRound("paper",getComputerChoice)
    console.log(round)
    console.log("You: " +humanScore + " / " + "Computer: " + computerScore)
    humanScoreDisplay.textContent = humanScore
    computerScoreDisplay.textContent = computerScore
    resultMessage.textContent = "Round Result: "+ round
    if (humanScore == 5 || computerScore == 5){
        if (humanScore == 5) {
            alert("You won! You beat the computer "+humanScore+" to "+computerScore)
        } else alert ("You lost. Womp womp. The computer beat you "+computerScore+" to "+humanScore);
        gameReset();
    }
})

rockButton.addEventListener("click", (event) => {
    console.log(event)
    let randomnumber = Math.random()
    let getComputerChoice = computerChoice(randomnumber)
    let round = playRound("rock",getComputerChoice)
    console.log(round)
    console.log("You: " +humanScore + " / " + "Computer: " + computerScore)
    humanScoreDisplay.textContent = humanScore
    computerScoreDisplay.textContent = computerScore
    resultMessage.textContent = "Round Result: "+ round
    if (humanScore == 5 || computerScore == 5){
        if (humanScore == 5) {
            alert("You won! You beat the computer "+humanScore+" to "+computerScore)
        } else alert ("You lost. Womp womp. The computer beat you "+computerScore+" to "+humanScore);
        gameReset();
    }
})
    
scissorsButton.addEventListener("click", () => {
    console.log(event)
    let randomnumber = Math.random()
    let getComputerChoice = computerChoice(randomnumber)
    let round = playRound("scissors",getComputerChoice)
    console.log(round)
    console.log("You: " +humanScore + " / " + "Computer: " + computerScore)
    humanScoreDisplay.textContent = humanScore
    computerScoreDisplay.textContent = computerScore
    resultMessage.textContent = "Round Result: "+ round
    if (humanScore == 5 || computerScore == 5){
        if (humanScore == 5) {
            alert("You won! You beat the computer "+humanScore+" to "+computerScore)
        } else alert ("You lost. Womp womp. The computer beat you "+computerScore+" to "+humanScore);
        gameReset();
    }
})

