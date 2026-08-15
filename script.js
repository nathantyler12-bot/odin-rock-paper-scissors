//Step 1
//Return the computer players selection of either rock, paper, or scissors
//Create a variable to store selection (getComputerChoice)
let randomnumber = Math.random()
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


//Step 2
//Gather human's choice
//Create a variable to store selection (getHumanChoice)




//Step 3
//Declare the players score variables
//Create two new variables named humanScore and computerScore globally = 0
let humanScore = 0
let computerScore = 0

//Step 4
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
}

//Step 5
//create a new function called playGame
//Move playRound and score variables to be declared in playGame
//call playRound 5 times

let round = 1

function playGame () {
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
    }
    
    while (round <= 5) {
        let getComputerChoice = computerChoice (randomnumber)
        console.log(getComputerChoice)

        let getHumanChoice = prompt("Select rock, paper, or scissors")
        console.log(getHumanChoice)

        let roundResult = playRound(getHumanChoice,getComputerChoice)
        console.log("Round " + round + " Result: " + roundResult)
        console.log("Current human score: " + humanScore)
        console.log("Current computer score: " + computerScore)
        alert("Round " + round + " Result: " + roundResult + "\nCurrent human score: " + humanScore + "\nCurrent computer score: " + computerScore)
        round++
    }

    let finalResultText

    if (round = 5) {
        if (humanScore > computerScore) {
            finalResultText = "You won!"
        } else if (computerScore > humanScore) {
            finalResultText = "You lost!"
        } else {
            finalResultText = "It's a tie. Whomp whomp."
        }
    }

    console.log(finalResultText)
    alert(finalResultText)
}

let gameResult = playGame()