import { UMBRAL_PRO } from './constants.js';

// funcion que determina el rango del jugador segun sus puntos
export function distinguirJugador(puntuacion, umbral = UMBRAL_PRO) {
    // si tiene suficientes puntos pro si no pringado
    if (puntuacion >= umbral) {
        return "Pro";
    } else {
        return "Pringado";
    }
}
