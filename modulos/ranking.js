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

// funcion para guardar un nuevo registro en el ranking
export function guardarEnRanking(nombre, puntuacion, dinero) {
    // obtenemos el ranking actual
    let ranking = obtenerRanking();
    
    // creamos el nuevo registro
    const nuevoRegistro = {
        nombre: nombre,
        puntuacion: puntuacion,
        dinero: dinero,
        fecha: new Date().toISOString()
    };
    
    // añadimos el nuevo registro
    ranking.push(nuevoRegistro);
    
    // ordenamos por puntuacion de mayor a menor
    ranking.sort(function(a, b) {
        return b.puntuacion - a.puntuacion;
    });
    
    // guardamos en localStorage
    localStorage.setItem('rankingJuego', JSON.stringify(ranking));
}

// funcion para obtener el ranking desde localStorage
export function obtenerRanking() {
    const rankingGuardado = localStorage.getItem('rankingJuego');
    
    if (rankingGuardado) {
        return JSON.parse(rankingGuardado);
    }
    
    return [];
}

// funcion para mostrar el ranking en la consola
export function mostrarRankingConsola() {
    const ranking = obtenerRanking();
    
    console.log('========== RANKING DEL JUEGO ==========');
    
    if (ranking.length === 0) {
        console.log('No hay registros en el ranking');
        return;
    }
    
    for (let i = 0; i < ranking.length; i++) {
        console.log('--------------------');
        console.log('Posición: ' + (i + 1));
        console.log('Nombre: ' + ranking[i].nombre);
        console.log('Puntuación: ' + ranking[i].puntuacion);
        console.log('Monedas: ' + ranking[i].dinero);
        console.log('Fecha: ' + new Date(ranking[i].fecha).toLocaleString());
    }
    
    console.log('========================================');
}
