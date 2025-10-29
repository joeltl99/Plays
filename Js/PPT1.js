//versión básica de "Piedra, Papel o Tijeras", usando prompt y console.log para interacciones de usuario.

//Variables globales para el puntaje.
let humanScore = 0;
let computerScore = 0;

//funcion para obtener la eleccion de la computadora.
function getComputerChoice() {
    const choices = [`piedra`, `papel`, `tijeras`];    
    const randomNumber = Math.floor(Math.random() * 3)
    return choices[randomNumber]
}

//funcion para obtener la eleccion del humano.
function getHumanChoice() {
    const userInput = prompt(`¿piedra, papel o tijeras?`).toLowerCase();

    if (userInput === "piedra" || userInput === "papel" || userInput === "tijeras") {
        return userInput;
    } else {
        return getHumanChoice(); // Vuelve a preguntar si la entrada no es válida
    }

}

//funcion para determinar el ganador.
function determineWinner(computerChoice, humanChoice) {
    if (computerChoice === humanChoice) {
        return `Empate`;
    } else if (
        (computerChoice === `piedra` && humanChoice === `tijeras`) ||
        (computerChoice === `tijeras` && humanChoice === `papel`) ||
        (computerChoice === `papel` && humanChoice === `piedra`)
    ) { 
        
        return `La computadora gana`;

        } else { 
            return `Tu ganas`;
        }

}

//funcion para jugar una ronda.
function playRound(humanChoice, computerChoice) {
    const result = determineWinner(computerChoice, humanChoice);
    if (result === `Tu ganas`) {
        humanScore++;
        console.log(`puntaje humano:`, humanScore);   
    } else if (result === `La computadora gana`) {
        computerScore++;
        console.log(`Puntaje computadora:`, computerScore);
    }
}

//funcion principal del juego para hacer que funcione todo.
function playGame() {
    humanScore = 0;
    computerScore = 0;

function playRound(humanChoice, computerChoice) {
    const result = determineWinner(computerChoice, humanChoice);
    if (result === `Tu ganas`) {
        humanScore++;
        console.log(`puntaje humano:`, humanScore);   
    } else if (result === `La computadora gana`) {
        computerScore++;
        console.log(`Puntaje computadora:`, computerScore);
    }
}

    for (let round = 1; round <= 5; round++) {
        console.log(`Ronda`, round);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        console.log(`Tú: ${humanSelection} vs Computadora: ${computerSelection}`);
        playRound(humanSelection, computerSelection);
    }

    //Mostrar el resultado final.
    console.log(`\n-- Resultado final --`);
    console.log(`Tu puntaje final: ${humanScore}`);
    console.log(`Puntaje final computadora: ${computerScore}`);

    if (humanScore > computerScore) {
        prompt(`Felicidades, ganaste el juego!`);
    } else if (computerScore > humanScore) {
        prompt(`La computadora gana el juego! Mejor suerte la próxima vez.`);
    } else {
        prompt(`El juego termina en empate!`);
    }

}

//Iniciar el juego.
playGame();

















