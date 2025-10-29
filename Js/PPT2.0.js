
// Version mejorada de "Piedra, Papel o Tijeras" usando SweetAlert2 para interacciones de usuario.

//funcion para obtener la eleccion de la computadora.
function getComputerChoice() {
    const choices = [`piedra`, `papel`, `tijeras`];    
    const randomNumber = Math.floor(Math.random() * 3)
    return choices[randomNumber]
}

//funcion para obtener la eleccion del humano.
async function getHumanChoice() {
  // Usamos un select de SweetAlert2 para evitar prompts nativos
  const inputOptions = {
    piedra: 'piedra',
    papel: 'papel',
    tijeras: 'tijeras'
  };

while (true) {
    const result = await swal.fire({
        title: `piedra, papel o tijeras?`,
        input: 'select',
        inputOptions,
        inputPlaceholder: 'Selecciona una opción',
        showCancelButton: true,
        confirmButtonText: 'Elegir',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#3085d6',
cancelButtonColor: '#d33',
    });

    if (result.isConfirmed && result.value) {
      return result.value; // 'piedra' | 'papel' | 'tijeras'
    }

    // si el usuario cancela, confirmamos si quiere salir o volver a elegir
    const  cancelConfirm = await swal.fire({
        title: `¿Deseas salir del juego?`,
        showCancelButton: true,
        confirmButtonText: 'Sí, salir',
        cancelButtonText: 'No, elegir',
        icon: 'question'
    });

    if (cancelConfirm.isConfirmed) {
      // Si decide salir, lanzamos una excepción para detener la ejecución
      throw new Error(`Juego cancelado por el usuario`);
    }
    // si no sale, se repite el bucle y vuelve a pedir la elección
  }

}

//funcion para determinar el ganador de ronda por ronda.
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

//funcion principal del juego para hacer que funcione todo.
async function playGame() {
    let humanScore = 0;
    let computerScore = 0;

  try {
    await swal.fire({
      title: '¡Bienvenido a Piedra, Papel o Tijeras!',
      text: 'Juega contra la computadora en 5 rondas. ¡Buena suerte!',
      icon: 'info',
      confirmButtonText: 'Comenzar Juego'
    });

    for (let round = 1; round <= 5; round++) {
        const humanSelection = await getHumanChoice();
        const computerSelection = getComputerChoice();
        const result = determineWinner(computerSelection, humanSelection);

        if (result === `Tu ganas`) humanScore++;
        else if (result === `La computadora gana`) computerScore++;
        
        await swal.fire({
          title: `Ronda ${round}`,
          html: `<strong>Tu:</strong> ${humanSelection} &nbsp; <strong>VS</strong> &nbsp; <strong>PC:</strong> ${computerSelection}` +
                `<br><br><strong>Resultado:</strong> ${result}` +
                `<br><br><strong>Puntaje:</strong> Tú ${humanScore} - PC ${computerScore}`,
          confirmButtonText: 'Continuar'
        });
  }

    //resultado final del juego y muestra al ganador final.
    let finalText = `Tu puntaje final: ${humanScore} <br> Puntaje final computadora: ${computerScore} <br><br>`;
    if (humanScore > computerScore) finalText += `¡Felicidades, ganaste el juego!`;
    else if (computerScore > humanScore) finalText += `La computadora gana el juego! Mejor suerte la próxima vez.`;
    else finalText += `¡El juego termina en empate!`;

    await swal.fire({
      title: '--Resultado Final--',
      html: finalText,
      icon: `seccess`,
      confirmButtonText: `Ok`
    });

    } catch (err) {
      // Manejo de la cancelación del juego
      await swal.fire({
        title: 'Juego Cancelado',
        text: 'El juego fue cancelado',
        icon: 'warning',
        confirmButtonText: 'Ok'
      });

    }  

}
// llamar para iniciar el juego.
playGame();