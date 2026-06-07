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
let getComputerChoice = computerChoice (randomnumber)
console.log(getComputerChoice)
//Use a function to randomly select the choice

//Store choice in variable

//Step 2
//Gather human's choice
//Create a variable to store selection (getHumanChoice)
let getHumanChoice

//Use a prompt to have the human select

//Step 3
//Declare the players score variables
//Create two new variables named humanScore and computerScore globally = 0

//Step 4
//Create a new function called playRound with two parameters humanChoice and computerChoice
//humanChoice should be case-insensitive
//console.log with win/lose announcement and why
//increment the scores

//Step 5
//create a new function called playGame
//Move playRound and score variables to be declared in playGame
//call playRound 5 times