import { PUNTUACION_BASE } from './constants.js';

// funcion que simula el combate entre el jugador y un enemigo
export function combate(jugador, enemigo) {
    // vida inicial de los personajes
    let vidaJugador = jugador.vidaTotal();
    let vidaEnemigo = enemigo.puntosVida;
    const registroTurnos = []; // guarda lo que pasa en cada turno
    let turno = 1;

    // el combate continua mientras ambos tengan vida
    while (vidaJugador > 0 && vidaEnemigo > 0) {
        // el jugador ataca primero
        const ataqueJugador = jugador.ataqueTotal();
        vidaEnemigo = vidaEnemigo - ataqueJugador;
        
        // evitamos que la vida sea negativa
        if (vidaEnemigo < 0) {
            vidaEnemigo = 0;
        }

        // guardamos lo que pasa en este turno
        registroTurnos.push("Turno " + turno + ": " + jugador.nombre + " hace " + ataqueJugador + " de daño");

        // si el enemigo muere, el jugador gana
        if (vidaEnemigo <= 0) {
            registroTurnos.push(enemigo.nombre + " ha sido derrotado");
            const puntosGanados = calcularPuntos(enemigo);
            const dineroGanado = calcularDinero(enemigo);
            
            return {
                ganador: jugador.nombre,
                puntos: puntosGanados,
                dinero: dineroGanado,
                turnos: registroTurnos
            };
        }

        // ahora ataca el enemigo, restando la defensa del jugador
        let ataqueEnemigo = enemigo.nivelAtaque - jugador.defensaTotal();
        
        // si la defensa es mayor que el ataque, no hace daño
        if (ataqueEnemigo < 0) {
            ataqueEnemigo = 0;
        }

        vidaJugador = vidaJugador - ataqueEnemigo;

        // evitamos que la vida sea negativa
        if (vidaJugador < 0) {
            vidaJugador = 0;
        }

        registroTurnos.push(enemigo.nombre + " hace " + ataqueEnemigo + " de daño");

        turno = turno + 1; // pasamos al siguiente turno
    }

    // si llegamos aqui es que el jugador perdio
    registroTurnos.push(jugador.nombre + " ha sido derrotado");
    return {
        ganador: enemigo.nombre,
        puntos: 0,
        dinero: 0,
        turnos: registroTurnos
    };
}

// funcion para calcular cuantos puntos gana el jugador al derrotar un enemigo
function calcularPuntos(enemigo) {
    let puntos = PUNTUACION_BASE + enemigo.nivelAtaque;

    // si es un jefe, da puntos extra multiplicados
    if (enemigo.ataqueExtra) {
        puntos = Math.round(puntos * enemigo.ataqueExtra);
    }

    return puntos;
}

// funcion para calcular cuanto dinero gana el jugador al derrotar un enemigo
function calcularDinero(enemigo) {
    // si es un jefe da 10 monedas, si es enemigo normal da 5
    if (enemigo.ataqueExtra) {
        return 10;
    }
    return 5;
}
